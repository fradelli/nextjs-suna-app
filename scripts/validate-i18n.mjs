import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createTranslator } from "next-intl";
import ts from "typescript";
import {
  isGeneratedFile,
  isTestFile,
  listFiles,
  parseSource,
  readSource,
} from "./source-files.mjs";

// SU-BR-072: Portuguese is the only language.
const LOCALE = "pt-BR";
const MESSAGES_DIRECTORY = "src/i18n/messages";
const CATALOG_PATH = `${MESSAGES_DIRECTORY}/${LOCALE}.json`;
const translatorFactories = new Set(["getTranslations", "useTranslations"]);
const translatorMethods = new Set(["has", "markup", "raw", "rich"]);
const visibleAttributes = new Set([
  "alt",
  "aria-label",
  "closeLabel",
  "description",
  "label",
  "pendingLabel",
  "placeholder",
  "title",
]);
const brandTexts = new Set(["suna"]);
// An internal gallery of the brand, which users never open.
const BRAND_GALLERY = "src/app/(prototype)/prototypes/brand/";
const htmlEntity = /&(?:#\d+|#x[0-9a-f]+|[a-z][a-z0-9]*);/giu;

export function flattenMessages(value, prefix = "") {
  return Object.entries(value).flatMap(([key, message]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    return typeof message === "object" && message !== null
      ? flattenMessages(message, fullKey)
      : [[fullKey, message]];
  });
}

export function validateCatalog(catalog) {
  const errors = [];
  const translate = createTranslator({
    locale: LOCALE,
    messages: catalog,
    onError(error) {
      // A missing value is expected: only the syntax of the message matters.
      if (error.code === "INVALID_MESSAGE") errors.push(error.message);
    },
  });

  for (const [key, message] of flattenMessages(catalog)) {
    if (typeof message !== "string" || !message.trim()) {
      errors.push(`${CATALOG_PATH}: ${key} is empty.`);
    } else {
      translate(key);
    }
  }
  return errors;
}

function isFunctionScope(node) {
  return ts.isFunctionLike(node) || ts.isSourceFile(node) || ts.isBlock(node);
}

function unwrap(expression) {
  while (
    ts.isAwaitExpression(expression) ||
    ts.isParenthesizedExpression(expression) ||
    ts.isAsExpression(expression) ||
    ts.isNonNullExpression(expression)
  ) {
    expression = expression.expression;
  }
  return expression;
}

function findTranslatorFactories(sourceFile) {
  const names = new Set(translatorFactories);
  const namespaces = new Set();
  for (const statement of sourceFile.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteral(statement.moduleSpecifier) ||
      !["next-intl", "next-intl/server"].includes(
        statement.moduleSpecifier.text,
      )
    ) {
      continue;
    }

    const bindings = statement.importClause?.namedBindings;
    if (!bindings) continue;
    if (ts.isNamespaceImport(bindings)) {
      namespaces.add(bindings.name.text);
    } else {
      for (const { name, propertyName } of bindings.elements) {
        if (translatorFactories.has((propertyName ?? name).text)) {
          names.add(name.text);
        }
      }
    }
  }

  return (node) => {
    if (!ts.isCallExpression(node)) return false;
    const expression = unwrap(node.expression);
    if (ts.isIdentifier(expression)) return names.has(expression.text);
    return (
      ts.isPropertyAccessExpression(expression) &&
      ts.isIdentifier(expression.expression) &&
      namespaces.has(expression.expression.text) &&
      translatorFactories.has(expression.name.text)
    );
  };
}

/** The literal namespace of `useTranslations()` or `getTranslations()`. */
function readNamespace(call) {
  const [argument] = call.arguments;
  if (!argument) return "";
  if (ts.isStringLiteralLike(argument)) return argument.text;
  if (!ts.isObjectLiteralExpression(argument)) return undefined;
  const property = argument.properties.findLast(({ name }) => {
    return (
      name &&
      (ts.isIdentifier(name) || ts.isStringLiteral(name)) &&
      name.text === "namespace"
    );
  });
  const propertiesAfterNamespace = argument.properties.slice(
    property ? argument.properties.indexOf(property) + 1 : 0,
  );
  if (
    propertiesAfterNamespace.some(
      (entry) =>
        ts.isSpreadAssignment(entry) ||
        (entry.name && ts.isComputedPropertyName(entry.name)),
    )
  ) {
    return undefined;
  }
  if (!property) return "";
  return ts.isPropertyAssignment(property) &&
    ts.isStringLiteralLike(property.initializer)
    ? property.initializer.text
    : undefined;
}

/** The name that receives the translator, also through `Promise.all`. */
function findTranslatorName(call) {
  let node = call;
  while (unwrap(node.parent) === call || ts.isAwaitExpression(node.parent)) {
    node = node.parent;
  }
  let declaration = node.parent;
  if (ts.isVariableDeclaration(declaration)) {
    return ts.isIdentifier(declaration.name) ? declaration.name : undefined;
  }
  if (!ts.isArrayLiteralExpression(declaration)) return undefined;

  const index = declaration.elements.indexOf(node);
  while (declaration && !ts.isVariableDeclaration(declaration)) {
    if (ts.isFunctionLike(declaration)) return undefined;
    declaration = declaration.parent;
  }
  const element =
    declaration &&
    ts.isArrayBindingPattern(declaration.name) &&
    declaration.name.elements[index];
  return element &&
    ts.isBindingElement(element) &&
    ts.isIdentifier(element.name)
    ? element.name
    : undefined;
}

function escapePattern(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** The patterns of a key argument, or `undefined` when it cannot be read. */
function readKeyPatterns(argument) {
  const expression = argument && unwrap(argument);
  if (!expression) return undefined;
  if (ts.isStringLiteralLike(expression)) {
    return [
      { label: expression.text, pattern: escapePattern(expression.text) },
    ];
  }
  if (ts.isConditionalExpression(expression)) {
    const whenTrue = readKeyPatterns(expression.whenTrue);
    const whenFalse = readKeyPatterns(expression.whenFalse);
    return whenTrue && whenFalse ? [...whenTrue, ...whenFalse] : undefined;
  }
  if (ts.isTemplateExpression(expression)) {
    const texts = [
      expression.head.text,
      ...expression.templateSpans.map(({ literal }) => literal.text),
    ];
    // A template without any fixed text would match every message.
    if (!texts.some((text) => /\w/.test(text))) return undefined;
    return [
      {
        label: texts.join("*"),
        pattern: texts.map(escapePattern).join("[^.]+"),
      },
    ];
  }
  return undefined;
}

/** Compares the messages that a file reads with the keys of the catalog. */
export function inspectMessageUse(path, content, keys) {
  const sourceFile = parseSource(path, content);
  const isTranslatorFactory = findTranslatorFactories(sourceFile);
  const errors = [];
  const usedKeys = new Set();
  const translators = [];
  const report = (node, message) => {
    const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart());
    errors.push(`${path}:${line + 1}: ${message}`);
  };

  const recordMessageKeys = (node, namespace, patterns, allowsGroup) => {
    for (const { label, pattern } of patterns) {
      const prefix = namespace ? `${escapePattern(namespace)}\\.` : "";
      const expression = new RegExp(
        `^${prefix}${pattern}${allowsGroup ? "(?:\\..+)?" : ""}$`,
      );
      const matches = keys.filter((key) => expression.test(key));
      for (const key of matches) usedKeys.add(key);
      if (matches.length === 0) {
        const fullLabel = namespace ? `${namespace}.${label}` : label;
        report(node, `the message ${fullLabel} does not exist.`);
      }
    }
  };

  const collect = (node) => {
    if (isTranslatorFactory(node)) {
      const namespace = readNamespace(node);
      const name = findTranslatorName(node);
      if (namespace === undefined) {
        report(node, "the namespace must be a literal text.");
      } else if (!name) {
        report(node, "assign the translator to a variable.");
      } else {
        let scope = name.parent;
        while (!isFunctionScope(scope)) scope = scope.parent;
        translators.push({ name, namespace, scope });
      }
      if (namespace && !keys.some((key) => key.startsWith(`${namespace}.`))) {
        report(node, `the namespace ${namespace} does not exist.`);
      }
    }
    ts.forEachChild(node, collect);
  };
  collect(sourceFile);

  const findTranslator = (identifier) => {
    for (let scope = identifier.parent; scope; scope = scope.parent) {
      const translator = translators.find(
        (item) => item.scope === scope && item.name.text === identifier.text,
      );
      if (translator) return translator;
      if (
        ts.isFunctionLike(scope) &&
        scope.parameters.some(({ name }) => name.getText() === identifier.text)
      ) {
        return undefined;
      }
    }
    return undefined;
  };

  /** The catalog keys of `messages.Group.key` on the imported catalog. */
  const catalogImport = sourceFile.statements.find(
    (statement) =>
      ts.isImportDeclaration(statement) &&
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text.endsWith(`messages/${LOCALE}.json`),
  )?.importClause?.name?.text;

  const visit = (node) => {
    if (ts.isIdentifier(node)) {
      const { parent } = node;
      const isMemberName =
        (ts.isPropertyAccessExpression(parent) ||
          ts.isPropertyAssignment(parent)) &&
        parent.name === node;
      const translator = isMemberName ? undefined : findTranslator(node);

      if (translator && translator.name !== node) {
        const isMethod =
          ts.isPropertyAccessExpression(parent) &&
          translatorMethods.has(parent.name.text);
        const callee = isMethod ? parent : node;
        const call = callee.parent;
        const isDependency =
          ts.isArrayLiteralExpression(parent) &&
          ts.isCallExpression(parent.parent);

        if (ts.isCallExpression(call) && call.expression === callee) {
          const patterns = readKeyPatterns(call.arguments[0]);
          if (patterns) {
            recordMessageKeys(
              node,
              translator.namespace,
              patterns,
              isMethod && ["has", "raw"].includes(parent.name.text),
            );
          } else {
            report(
              node,
              "the message key cannot be checked; use a literal text or a template with fixed text.",
            );
          }
        } else if (!isDependency) {
          report(
            node,
            "a translator passed to other code cannot be checked; pass the translated text.",
          );
        }
      } else if (
        catalogImport === node.text &&
        ts.isPropertyAccessExpression(parent) &&
        parent.expression === node
      ) {
        let access = parent;
        const names = [parent.name.text];
        while (
          ts.isPropertyAccessExpression(access.parent) &&
          access.parent.expression === access
        ) {
          access = access.parent;
          names.push(access.name.text);
        }
        const label = names.join(".");
        recordMessageKeys(
          node,
          "",
          [{ label, pattern: escapePattern(label) }],
          true,
        );
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);

  return { errors, usedKeys };
}

function hasVisibleText(text) {
  const visible = text.replace(htmlEntity, "").trim();
  const label = visible.replace(/^[\s\p{P}]+|[\s\p{P}]+$/gu, "");
  return /\p{L}/u.test(visible) && !brandTexts.has(label.toLowerCase());
}

/** The literal texts that a JSX expression can show, such as both sides of `a ? b : c`. */
function readShownTexts(node) {
  if (!node) return [];
  const expression = unwrap(node);
  if (ts.isStringLiteralLike(expression)) return [expression];
  if (ts.isTemplateExpression(expression)) {
    return [
      expression.head,
      ...expression.templateSpans.map(({ literal }) => literal),
    ];
  }
  if (ts.isConditionalExpression(expression)) {
    return [
      ...readShownTexts(expression.whenTrue),
      ...readShownTexts(expression.whenFalse),
    ];
  }
  if (ts.isBinaryExpression(expression))
    return readShownTexts(expression.right);
  return [];
}

/** Text that the user reads and that is written in JSX, outside the catalog. */
export function findHardcodedText(path, content) {
  const sourceFile = parseSource(path, content);
  const errors = [];
  const visit = (node) => {
    let texts = [];
    if (ts.isJsxText(node)) {
      texts = [node];
    } else if (
      ts.isJsxAttribute(node) &&
      node.initializer &&
      visibleAttributes.has(node.name.getText())
    ) {
      texts = ts.isJsxExpression(node.initializer)
        ? readShownTexts(node.initializer.expression)
        : readShownTexts(node.initializer);
    } else if (ts.isJsxExpression(node) && !ts.isJsxAttribute(node.parent)) {
      texts = readShownTexts(node.expression);
    }

    for (const textNode of texts) {
      if (!hasVisibleText(textNode.text)) continue;
      const { line } = sourceFile.getLineAndCharacterOfPosition(
        textNode.getStart(),
      );
      const shown = textNode.text.trim().replace(/\s+/g, " ");
      errors.push(
        `${path}:${line + 1}: move the text "${shown}" to ${CATALOG_PATH}.`,
      );
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return errors;
}

export function validateI18n(repositoryRoot = process.cwd()) {
  const catalog = JSON.parse(readSource(repositoryRoot, CATALOG_PATH));
  const keys = flattenMessages(catalog).map(([key]) => key);
  const usedKeys = new Set();
  const errors = validateCatalog(catalog);

  for (const file of listFiles(repositoryRoot, MESSAGES_DIRECTORY)) {
    if (file !== CATALOG_PATH) {
      errors.push(`${file}: ${LOCALE} is the only locale.`);
    }
  }

  for (const file of listFiles(repositoryRoot, "src")) {
    if (!/\.tsx?$/.test(file) || isTestFile(file) || isGeneratedFile(file)) {
      continue;
    }
    const content = readSource(repositoryRoot, file);
    const use = inspectMessageUse(file, content, keys);
    errors.push(...use.errors);
    for (const key of use.usedKeys) usedKeys.add(key);
    if (file.endsWith(".tsx") && !file.startsWith(BRAND_GALLERY)) {
      errors.push(...findHardcodedText(file, content));
    }
  }

  for (const key of keys) {
    if (!usedKeys.has(key)) {
      errors.push(`${CATALOG_PATH}: ${key} is not used.`);
    }
  }
  return { errors, messageCount: keys.length };
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  const { errors, messageCount } = validateI18n();
  if (errors.length > 0) {
    console.error(`Message check failed:\n\n- ${errors.join("\n- ")}`);
    process.exitCode = 1;
  } else {
    console.log(`Message check passed: ${messageCount} messages, all in use.`);
  }
}
