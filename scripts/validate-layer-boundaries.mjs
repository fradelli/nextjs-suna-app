import { isBuiltin } from "node:module";
import { posix } from "node:path";
import ts from "typescript";
import {
  isGeneratedFile,
  isTestFile,
  listFiles,
  parseSource,
  readSource,
} from "./source-files.mjs";

const uiPackages =
  /^(?:@fradelli\/ui|lucide-react|react-dom|react-hook-form|@hookform\/resolvers)(?:\/|$)/;
const serverPackages = /^(?:server-only|next\/headers|next-intl\/server)$/;
const runtimeGlobals = new Set([
  "document",
  "fetch",
  "global",
  "globalThis",
  "localStorage",
  "navigator",
  "process",
  "sessionStorage",
  "window",
]);

const isBrowserPackage = (name) => !isBuiltin(name);

/**
 * What each kind of file may import. `layers` are layers of the same feature,
 * except for `app`, which composes every feature. `shared` is code outside the
 * layers: `src/lib`, `src/config`, and `src/i18n`.
 */
const importRules = {
  domain: { layers: ["domain"], allowsPackage: () => false },
  application: {
    layers: ["application", "domain"],
    allowsPackage: (name) => name === "zod",
  },
  // `data` wraps the generated client and its query hooks.
  data: {
    layers: ["data", "application", "domain"],
    kinds: ["shared", "generated"],
    allowsPackage: (name) => isBrowserPackage(name) && !uiPackages.test(name),
  },
  // The browser calls the API, so `ui` uses the hooks of `data`.
  ui: {
    layers: ["ui", "data", "application", "domain"],
    kinds: ["components", "shared"],
    allowsPackage: isBrowserPackage,
  },
  components: {
    layers: [],
    kinds: ["components", "shared"],
    allowsPackage: isBrowserPackage,
  },
  app: {
    layers: ["ui", "data", "application", "domain"],
    kinds: ["app", "components", "shared"],
    allowsPackage: () => true,
  },
  shared: { layers: [], kinds: ["shared"], allowsPackage: () => true },
  // The runtime and the error contract of the API client.
  "API runtime": {
    layers: [],
    kinds: ["shared", "generated"],
    allowsPackage: () => true,
  },
};

function classify(path) {
  if (isGeneratedFile(path)) return { kind: "generated" };
  if (path.startsWith("src/app/")) return { kind: "app" };
  if (path.startsWith("src/components/")) return { kind: "components" };

  const feature = path.match(/^src\/features\/([^/]+)\/(?:([^/]+)\/)?/);
  if (feature) {
    const isLayer = ["domain", "application", "data"].includes(feature[2]);
    // A file without a layer follows the rules of `ui` until it moves.
    return {
      kind: isLayer ? feature[2] : "ui",
      feature: feature[1],
    };
  }

  if (path.startsWith("src/")) return { kind: "shared" };
  return { kind: "outside src" };
}

function explainForbiddenPath(source, target) {
  const from = classify(source);
  const to = classify(target);
  const rule =
    importRules[source.startsWith("src/lib/api/") ? "API runtime" : from.kind];

  if (to.kind === "generated" && !rule.kinds?.includes("generated")) {
    return `only data may import the generated client (${target}).`;
  }
  if (!to.feature) {
    return rule.kinds?.includes(to.kind)
      ? undefined
      : `${from.kind} cannot import ${target}.`;
  }
  if (from.feature && from.feature !== to.feature) {
    return `the feature "${from.feature}" cannot import the feature "${to.feature}" (${target}).`;
  }
  return rule.layers.includes(to.kind)
    ? undefined
    : `${from.kind} cannot import ${target}.`;
}

/** The repository file of an import, or `undefined` for a package. */
function resolveImport(importer, specifier, files) {
  let path;
  if (specifier.startsWith("@/")) {
    path = posix.normalize(`src/${specifier.slice(2)}`);
  } else if (/^\.{1,2}(?:\/|$)/.test(specifier)) {
    path = posix.join(posix.dirname(importer), specifier);
  } else {
    return undefined;
  }

  const withoutExtension = path.replace(/\.jsx?$/, "");
  return (
    [
      path,
      `${path}.ts`,
      `${path}.tsx`,
      `${withoutExtension}.ts`,
      `${withoutExtension}.tsx`,
      `${path}/index.ts`,
      `${path}/index.tsx`,
    ].find((candidate) => files.has(candidate)) ?? path
  );
}

function isTypeOnly(clause) {
  if (!clause) return false;
  if (clause.isTypeOnly) return true;
  const names = clause.exportClause ?? clause.namedBindings;
  return (
    !clause.name &&
    !!names &&
    (ts.isNamedImports(names) || ts.isNamedExports(names)) &&
    names.elements.length > 0 &&
    names.elements.every((element) => element.isTypeOnly)
  );
}

function collectDeclaredNames(sourceFile) {
  const names = new Set();
  const visit = (node) => {
    if (
      (ts.isVariableDeclaration(node) ||
        ts.isParameter(node) ||
        ts.isBindingElement(node) ||
        ts.isFunctionDeclaration(node) ||
        ts.isImportClause(node) ||
        ts.isNamespaceImport(node) ||
        ts.isImportSpecifier(node)) &&
      node.name &&
      ts.isIdentifier(node.name)
    ) {
      names.add(node.name.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return names;
}

/** A runtime global used as a value, not as a type or the name of a member. */
function isGlobalReference(node, declaredNames) {
  if (
    !ts.isIdentifier(node) ||
    !runtimeGlobals.has(node.text) ||
    declaredNames.has(node.text)
  ) {
    return false;
  }
  const { parent } = node;
  const isMemberName =
    (ts.isPropertyAccessExpression(parent) && parent.name === node) ||
    (ts.isBindingElement(parent) && parent.propertyName === node) ||
    (parent.name === node && !ts.isShorthandPropertyAssignment(parent));
  return (
    !isMemberName &&
    !ts.isTypeReferenceNode(parent) &&
    !ts.isTypeQueryNode(parent) &&
    !ts.isQualifiedName(parent)
  );
}

function hasClientDirective(sourceFile) {
  for (const statement of sourceFile.statements) {
    if (
      !ts.isExpressionStatement(statement) ||
      !ts.isStringLiteral(statement.expression)
    ) {
      return false;
    }
    if (statement.expression.text === "use client") return true;
  }
  return false;
}

/** Every import, export, `import()`, `require()`, and import type of a file. */
function readModule(sourceFile) {
  const imports = [];
  const globals = new Set();
  let computedImportCount = 0;
  const declaredNames = collectDeclaredNames(sourceFile);
  const add = (specifier, typeOnly) => {
    if (specifier && ts.isStringLiteralLike(specifier)) {
      imports.push({ specifier: specifier.text, typeOnly });
    }
  };

  const visit = (node) => {
    if (ts.isImportDeclaration(node)) {
      add(node.moduleSpecifier, isTypeOnly(node.importClause));
    } else if (ts.isExportDeclaration(node)) {
      add(node.moduleSpecifier, isTypeOnly(node));
    } else if (ts.isExternalModuleReference(node)) {
      add(node.expression, node.parent.isTypeOnly);
    } else if (ts.isImportTypeNode(node)) {
      add(node.argument.literal, true);
    } else if (
      ts.isCallExpression(node) &&
      (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
        (ts.isIdentifier(node.expression) &&
          node.expression.text === "require"))
    ) {
      const [specifier] = node.arguments;
      if (specifier && ts.isStringLiteralLike(specifier)) add(specifier, false);
      else computedImportCount++;
    } else if (isGlobalReference(node, declaredNames)) {
      globals.add(node.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);

  return {
    globals,
    computedImportCount,
    imports,
    isClient: hasClientDirective(sourceFile),
  };
}

/** Groups of files that import each other at runtime (Tarjan's algorithm). */
function findCycles(graph) {
  const order = new Map();
  const lowest = new Map();
  const stack = [];
  const cycles = [];
  const visit = (file) => {
    order.set(file, order.size);
    lowest.set(file, order.get(file));
    stack.push(file);
    for (const target of graph.get(file) ?? []) {
      if (!order.has(target)) visit(target);
      if (stack.includes(target)) {
        lowest.set(file, Math.min(lowest.get(file), lowest.get(target)));
      }
    }
    if (lowest.get(file) !== order.get(file)) return;
    const group = stack.splice(stack.indexOf(file));
    if (group.length > 1 || graph.get(file)?.has(file)) {
      cycles.push(group.sort());
    }
  };
  for (const file of graph.keys()) if (!order.has(file)) visit(file);
  return cycles;
}

export function validateLayerBoundaries({
  repositoryRoot = process.cwd(),
} = {}) {
  const violations = [];
  const files = new Set(listFiles(repositoryRoot, "src"));
  const sources = [...files].filter(
    (path) =>
      /\.tsx?$/.test(path) && !isTestFile(path) && !isGeneratedFile(path),
  );
  const graph = new Map(sources.map((source) => [source, new Set()]));

  for (const file of sources) {
    const { kind } = classify(file);
    const { globals, computedImportCount, imports, isClient } = readModule(
      parseSource(file, readSource(repositoryRoot, file)),
    );
    const messages = [];

    if (kind === "domain") {
      for (const name of globals) {
        messages.push(`domain cannot use the global ${name}.`);
      }
    }
    for (let index = 0; index < computedImportCount; index++) {
      messages.push("a computed import cannot be checked; use a literal path.");
    }

    for (const { specifier, typeOnly } of imports) {
      const target = resolveImport(file, specifier, files);
      if (target) {
        if (!typeOnly && graph.has(target)) graph.get(file).add(target);
        const message = explainForbiddenPath(file, target);
        if (message) messages.push(message);
      } else if (!importRules[kind].allowsPackage(specifier)) {
        messages.push(`${kind} cannot import the package ${specifier}.`);
      } else if (
        isClient &&
        !typeOnly &&
        (isBuiltin(specifier) || serverPackages.test(specifier))
      ) {
        messages.push(`client code cannot import the package ${specifier}.`);
      }
    }

    for (const message of messages) violations.push({ file, message });
  }

  for (const cycle of findCycles(graph)) {
    violations.push({
      file: cycle[0],
      message: `these files import each other: ${cycle.join(", ")}.`,
    });
  }
  return violations;
}
