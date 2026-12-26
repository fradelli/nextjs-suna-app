import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { onTestFinished } from "vitest";

/** A temporary repository with the given files, removed after the test. */
export function createRepository(files) {
  const repositoryRoot = mkdtempSync(join(tmpdir(), "suna-checks-"));
  onTestFinished(() =>
    rmSync(repositoryRoot, { recursive: true, force: true }),
  );

  for (const [path, content] of Object.entries(files)) {
    const absolutePath = join(repositoryRoot, path);
    mkdirSync(dirname(absolutePath), { recursive: true });
    writeFileSync(absolutePath, content);
  }
  return repositoryRoot;
}
