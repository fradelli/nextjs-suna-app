import { describe, expect, it } from "vitest";
import { createRepository } from "./repository-fixture.mjs";
import { validateComponentStructure } from "./validate-component-structure.mjs";

function validate(...paths) {
  const files = Object.fromEntries(paths.map((path) => [path, ""]));
  return validateComponentStructure({
    repositoryRoot: createRepository(files),
  }).map(({ file, message }) => `${file}: ${message}`);
}

describe("component structure", () => {
  it("accepts the four layers and a folder for each component", () => {
    expect(
      validate(
        "src/features/auth/domain/session.ts",
        "src/features/auth/application/sign-in.test.ts",
        "src/features/auth/data/use-sign-in.ts",
        "src/features/auth/data/hooks.test-utils.tsx",
        "src/features/auth/ui/hooks/use-form.ts",
        "src/features/auth/ui/sign-in/sign-in.tsx",
        "src/features/auth/ui/sign-in/sign-in.styles.ts",
        "src/features/auth/ui/sign-in/sign-in.test.tsx",
        "src/features/auth/ui/sign-in/sign-in-form/sign-in-form.tsx",
        "src/components/shared/marker/marker.tsx",
      ),
    ).toEqual([]);
  });

  it.each([
    "src/features/auth/index.ts",
    "src/features/auth/hooks/use-sign-in.ts",
    "src/features/auth/ui.ts",
  ])("rejects %s, which has no layer", (path) => {
    expect(validate(path)).toEqual([
      `${path}: a feature file belongs in domain, application, data, or ui of its feature.`,
    ]);
  });

  it("rejects a component outside ui", () => {
    expect(validate("src/features/auth/data/form/form.tsx")).toEqual([
      "src/features/auth/data/form/form.tsx: a component belongs in ui, not in data.",
    ]);
  });

  it("rejects a component without a folder of its own", () => {
    expect(validate("src/components/shared/marker.tsx")).toEqual([
      'src/components/shared/marker.tsx: the component belongs in a folder named "marker".',
    ]);
  });

  it("rejects the file of another component in the folder", () => {
    expect(
      validate(
        "src/components/shared/marker/marker.tsx",
        "src/components/shared/marker/badge.styles.ts",
      ),
    ).toEqual([
      'src/components/shared/marker/badge.styles.ts: the folder of the component "marker" holds only files named "marker.*".',
    ]);
  });
});
