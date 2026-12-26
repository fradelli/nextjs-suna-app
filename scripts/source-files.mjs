import { existsSync, readdirSync, readFileSync } from "node:fs";
import { relative, resolve } from "node:path";
import ts from "typescript";

/** Every file under a repository folder, as sorted paths with forward slashes. */
export function listFiles(repositoryRoot, directory) {
  const absoluteDirectory = resolve(repositoryRoot, directory);
  if (!existsSync(absoluteDirectory)) return [];

  return readdirSync(absoluteDirectory, {
    recursive: true,
    withFileTypes: true,
  })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      relative(
        repositoryRoot,
        resolve(entry.parentPath, entry.name),
      ).replaceAll("\\", "/"),
    )
    .sort();
}

export function readSource(repositoryRoot, path) {
  return readFileSync(resolve(repositoryRoot, path), "utf8");
}

export function parseSource(path, content) {
  return ts.createSourceFile(
    path,
    content,
    ts.ScriptTarget.Latest,
    true,
    path.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
}

export function isTestFile(path) {
  return /\.(?:test|spec|test-utils)\.[a-z]+$/.test(path);
}

export function isGeneratedFile(path) {
  return path.startsWith("src/lib/api/generated/");
}
