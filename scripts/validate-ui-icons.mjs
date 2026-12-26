import ts from "typescript";
import {
  isTestFile,
  listFiles,
  parseSource,
  readSource,
} from "./source-files.mjs";

const UI_ROOTS = ["src/app", "src/components", "src/features"];
// The Suna symbol is brand artwork, which no icon library has.
const BRAND_ARTWORK_ROOT = "src/components/shared/brand/";
const actionTags = new Set([
  "a",
  "button",
  "Button",
  "Link",
  "NavigationItem",
  "PendingButton",
  "summary",
]);
const improvisedSymbol = /^(?:[+×←→▴▾▶⏸✕✓]|.*[🗑💬].*)$/u;

function isActionContent(node) {
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (
      ts.isJsxElement(parent) &&
      actionTags.has(parent.openingElement.tagName.getText())
    ) {
      return true;
    }
  }
  return false;
}

function isChildExpression(node) {
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (ts.isJsxExpression(parent)) return !ts.isJsxAttribute(parent.parent);
  }
  return false;
}

export function findUiIconMessages(path, content) {
  const messages = [];
  const visit = (node) => {
    if (
      (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) &&
      node.tagName.getText() === "svg"
    ) {
      messages.push("use a lucide-react icon instead of a handmade SVG.");
    }

    const isText =
      ts.isJsxText(node) ||
      (ts.isStringLiteralLike(node) && isChildExpression(node));
    if (
      isText &&
      isActionContent(node) &&
      improvisedSymbol.test(node.text.replaceAll("\uFE0F", "").trim())
    ) {
      messages.push(
        `use a lucide-react icon instead of the symbol "${node.text.trim()}".`,
      );
    }
    ts.forEachChild(node, visit);
  };
  visit(parseSource(path, content));
  return messages;
}

export function validateUiIcons({ repositoryRoot = process.cwd() } = {}) {
  return UI_ROOTS.flatMap((root) => listFiles(repositoryRoot, root))
    .filter(
      (file) =>
        file.endsWith(".tsx") &&
        !isTestFile(file) &&
        !file.startsWith(BRAND_ARTWORK_ROOT),
    )
    .flatMap((file) =>
      findUiIconMessages(file, readSource(repositoryRoot, file)).map(
        (message) => ({ file, message }),
      ),
    );
}
