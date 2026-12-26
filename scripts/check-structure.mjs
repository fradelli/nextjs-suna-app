import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { validateComponentStructure } from "./validate-component-structure.mjs";
import { validateLayerBoundaries } from "./validate-layer-boundaries.mjs";
import { validateUiIcons } from "./validate-ui-icons.mjs";

// Violations that SU-E16-T04 and SU-E16-T05 still remove. The list only shrinks.
const BASELINE_PATH = "scripts/structure-baseline.json";

export function findStructureViolations(repositoryRoot = process.cwd()) {
  return [
    ...validateComponentStructure({ repositoryRoot }),
    ...validateLayerBoundaries({ repositoryRoot }),
    ...validateUiIcons({ repositoryRoot }),
  ];
}

/** `{ [file]: message[] }`, sorted. A repeated violation repeats its message. */
export function toBaseline(violations) {
  const baseline = {};
  const byFile = Map.groupBy(violations, ({ file }) => file);
  for (const file of [...byFile.keys()].sort()) {
    baseline[file] = byFile
      .get(file)
      .map(({ message }) => message)
      .sort();
  }
  return baseline;
}

function fromBaseline(baseline) {
  return Object.entries(baseline).flatMap(([file, messages]) =>
    messages.map((message) => ({ file, message })),
  );
}

/** The violations of `first` that `second` does not have, counting repetitions. */
function subtract(first, second) {
  const toKey = ({ file, message }) => `${file}: ${message}`;
  const remaining = new Map();
  for (const violation of second) {
    const key = toKey(violation);
    remaining.set(key, (remaining.get(key) ?? 0) + 1);
  }
  return first.filter((violation) => {
    const key = toKey(violation);
    const count = remaining.get(key) ?? 0;
    if (count > 0) remaining.set(key, count - 1);
    return count === 0;
  });
}

export function compareWithBaseline(violations, baseline, targetBaseline) {
  const known = fromBaseline(baseline);
  return {
    added: subtract(violations, known),
    fixed: subtract(known, violations),
    grown: targetBaseline ? subtract(known, fromBaseline(targetBaseline)) : [],
  };
}

export function removeFixed(violations, baseline) {
  const known = fromBaseline(baseline);
  return toBaseline(subtract(known, subtract(known, violations)));
}

/** The baseline of a Git revision, or `undefined` when it has none. */
function readBaselineAt(revision) {
  const git = (...parameters) =>
    execFileSync("git", parameters, { encoding: "utf8" });
  // An unknown revision fails here instead of passing as a missing baseline.
  const listed = git("ls-tree", "--name-only", revision, "--", BASELINE_PATH);
  return listed.trim()
    ? JSON.parse(git("show", `${revision}:${BASELINE_PATH}`))
    : undefined;
}

function main() {
  const { values } = parseArgs({
    options: {
      "base-ref": { type: "string" },
      prune: { type: "boolean", default: false },
    },
  });
  const violations = findStructureViolations();
  let baseline = existsSync(BASELINE_PATH)
    ? JSON.parse(readFileSync(BASELINE_PATH, "utf8"))
    : {};

  if (values.prune) {
    baseline = removeFixed(violations, baseline);
    writeFileSync(BASELINE_PATH, `${JSON.stringify(baseline, null, 2)}\n`);
  }

  const { added, fixed, grown } = compareWithBaseline(
    violations,
    baseline,
    values["base-ref"] ? readBaselineAt(values["base-ref"]) : undefined,
  );
  const report = (title, list) => {
    if (list.length === 0) return;
    process.exitCode = 1;
    console.error(`${title}\n`);
    for (const { file, message } of list)
      console.error(`- ${file}: ${message}`);
    console.error("");
  };

  report("New structure violations:", added);
  report(
    "Fixed violations still in the baseline. Run pnpm structure:check --prune:",
    fixed,
  );
  report(
    `Violations added to ${BASELINE_PATH}. Fix them instead; the list only shrinks:`,
    grown,
  );
  if (!process.exitCode) {
    console.log(
      `Structure check passed. The baseline has ${violations.length} violations left.`,
    );
  }
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) main();
