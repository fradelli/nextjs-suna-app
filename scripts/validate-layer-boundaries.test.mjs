import { describe, expect, it } from "vitest";
import { createRepository } from "./repository-fixture.mjs";
import { validateLayerBoundaries } from "./validate-layer-boundaries.mjs";

const GENERATED = "src/lib/api/generated/sandicts-api/auth/auth.ts";
const files = {
  [GENERATED]: "export const useSignIn = 1;",
  "src/components/shared/card/card.tsx": "export const Card = 1;",
  "src/lib/routes/app-routes.ts": "export const routes = 1;",
  "src/features/auth/domain/session.ts": "export const session = 1;",
  "src/features/auth/application/sign-in.ts": "export const signIn = 1;",
  "src/features/auth/data/use-sign-in.ts": "export const useSignIn = 1;",
  "src/features/auth/ui/screen/screen.tsx": "export const Screen = 1;",
  "src/features/courts/domain/court.ts": "export const court = 1;",
};

function validate(changes) {
  return validateLayerBoundaries({
    repositoryRoot: createRepository({ ...files, ...changes }),
  }).map(({ file, message }) => `${file}: ${message}`);
}

function importIn(file, specifier) {
  return validate({ [file]: `import { x } from "${specifier}";` });
}

const auth = "src/features/auth";
const generatedImport = "@/lib/api/generated/sandicts-api/auth/auth";

describe("layer boundaries", () => {
  it.each([
    [`${auth}/domain/rule.ts`, "./session"],
    [`${auth}/application/use-case.ts`, "../domain/session"],
    [`${auth}/application/use-case.ts`, "zod"],
    [`${auth}/data/hook.ts`, generatedImport],
    [`${auth}/data/hook.ts`, "@tanstack/react-query"],
    [`${auth}/data/hook.ts`, "@/lib/routes/app-routes"],
    [`${auth}/ui/form/form.tsx`, "../../data/use-sign-in"],
    [`${auth}/ui/form/form.tsx`, "@/components/shared/card/card"],
    ["src/app/page.tsx", "@/features/auth/ui/screen/screen"],
    ["src/lib/api/runtime/error.ts", generatedImport],
  ])("accepts %s importing %s", (file, specifier) => {
    expect(importIn(file, specifier)).toEqual([]);
  });

  it.each([
    [`${auth}/domain/rule.ts`, "../application/sign-in"],
    [`${auth}/domain/rule.ts`, "@/lib/routes/app-routes"],
    [`${auth}/domain/rule.ts`, "react"],
    [`${auth}/application/use-case.ts`, "../data/use-sign-in"],
    [`${auth}/application/use-case.ts`, "react"],
    [`${auth}/data/hook.ts`, "../ui/screen/screen"],
    [`${auth}/data/hook.ts`, "@/components/shared/card/card"],
    [`${auth}/data/hook.ts`, "@fradelli/ui/button"],
    [`${auth}/ui/form/form.tsx`, "@/app/page"],
    [`${auth}/ui/form/form.tsx`, "node:fs"],
    ["src/components/shared/a/a.tsx", "@/features/auth/data/use-sign-in"],
    ["src/lib/helper.ts", "@/features/auth/domain/session"],
    ["src/lib/helper.ts", "@/components/shared/card/card"],
    ["src/lib/helper.ts", "../../scripts/check"],
  ])("rejects %s importing %s", (file, specifier) => {
    expect(importIn(file, specifier)).toHaveLength(1);
  });

  it.each([
    `${auth}/ui/form/form.tsx`,
    `${auth}/ui/hooks/use-form.ts`,
    `${auth}/ui/lib/format.ts`,
    `${auth}/hooks/use-old.ts`,
    `${auth}/application/use-case.ts`,
    "src/app/page.tsx",
    "src/components/shared/a/a.tsx",
    "src/lib/auth/session.ts",
  ])("allows the generated client only in data, not in %s", (file) => {
    expect(importIn(file, generatedImport)).toEqual([
      `${file}: only data may import the generated client (${GENERATED}).`,
    ]);
  });

  it.each([
    `export * from "${generatedImport}";`,
    `const load = () => import("${generatedImport}");`,
    `const client = require("${generatedImport}");`,
    `type Client = import("${generatedImport}").Client;`,
    `import type { Client } from "${generatedImport}";`,
    "import '../../../../lib/api/generated/sandicts-api/auth/auth';",
  ])("reads every form of import: %s", (content) => {
    expect(validate({ [`${auth}/ui/form/form.tsx`]: content })).toHaveLength(1);
  });

  it("ignores an import inside a comment or a text", () => {
    const content = `// import "${generatedImport}"\nexport const x = 'import "${generatedImport}"';`;
    expect(validate({ [`${auth}/ui/form/form.tsx`]: content })).toEqual([]);
  });

  it("counts a repeated forbidden import as a new violation", () => {
    const file = `${auth}/ui/form/form.tsx`;
    const content = `import type { Client } from "${generatedImport}";`;
    expect(
      validate({
        [file]: `${content}\nconst load = () => import("${generatedImport}");`,
      }),
    ).toEqual([
      ...validate({ [file]: content }),
      ...validate({ [file]: content }),
    ]);
  });

  it("rejects a computed import", () => {
    expect(
      validate({ "src/lib/load.ts": "export const l = (p) => import(p);" }),
    ).toEqual([
      "src/lib/load.ts: a computed import cannot be checked; use a literal path.",
    ]);
  });

  it.each(["domain", "data", "ui/form"])(
    "rejects an import from %s of another feature",
    (folder) => {
      expect(
        importIn(`${auth}/${folder}/form.ts`, "@/features/courts/domain/court"),
      ).toEqual([
        `${auth}/${folder}/form.ts: the feature "auth" cannot import the feature "courts" (src/features/courts/domain/court.ts).`,
      ]);
    },
  );

  it("keeps runtime globals out of domain", () => {
    expect(
      validate({
        [`${auth}/domain/rule.ts`]:
          "export const a = window.location; export const b = { fetch: 1 }.fetch;",
      }),
    ).toEqual([`${auth}/domain/rule.ts: domain cannot use the global window.`]);
  });

  it("rejects a server package in client code", () => {
    expect(
      validate({
        "src/app/client.tsx":
          '"use client";\nimport { readFile } from "node:fs";',
      }),
    ).toEqual([
      "src/app/client.tsx: client code cannot import the package node:fs.",
    ]);
  });

  it("rejects a runtime cycle and accepts a type cycle", () => {
    const cycle = (keyword) => ({
      "src/lib/a.ts": 'import { b } from "./b"; export const a = b;',
      "src/lib/b.ts": `import ${keyword} { a } from "./a"; export const b = 1;`,
    });
    expect(validate(cycle(""))).toEqual([
      "src/lib/a.ts: these files import each other: src/lib/a.ts, src/lib/b.ts.",
    ]);
    expect(validate(cycle("type"))).toEqual([]);
  });

  it("does not check tests", () => {
    expect(importIn(`${auth}/ui/form/form.test.tsx`, generatedImport)).toEqual(
      [],
    );
  });
});
