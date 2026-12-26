import { posix } from "node:path";
import { isTestFile, listFiles } from "./source-files.mjs";

const COMPONENT_ROOTS = ["src/components", "src/features"];
const FEATURE_LAYER = /^src\/features\/[^/]+\/(domain|application|data|ui)\//;

function isComponentFile(path) {
  return path.endsWith(".tsx") && !isTestFile(path);
}

/** Each feature file has a layer, and each component has a folder of its own. */
export function validateComponentStructure({
  repositoryRoot = process.cwd(),
} = {}) {
  const violations = [];
  const files = COMPONENT_ROOTS.flatMap((root) =>
    listFiles(repositoryRoot, root),
  );

  for (const file of files) {
    if (!file.startsWith("src/features/")) continue;
    const layer = file.match(FEATURE_LAYER)?.[1];

    if (!layer) {
      violations.push({
        file,
        message:
          "a feature file belongs in domain, application, data, or ui of its feature.",
      });
    } else if (layer !== "ui" && isComponentFile(file)) {
      violations.push({
        file,
        message: `a component belongs in ui, not in ${layer}.`,
      });
    }
  }

  for (const file of files.filter(isComponentFile)) {
    const name = posix.basename(file, ".tsx");
    const directory = posix.dirname(file);

    if (posix.basename(directory) !== name) {
      violations.push({
        file,
        message: `the component belongs in a folder named "${name}".`,
      });
      continue;
    }

    for (const sibling of files) {
      if (
        posix.dirname(sibling) === directory &&
        !posix.basename(sibling).startsWith(`${name}.`)
      ) {
        violations.push({
          file: sibling,
          message: `the folder of the component "${name}" holds only files named "${name}.*".`,
        });
      }
    }
  }

  return violations;
}
