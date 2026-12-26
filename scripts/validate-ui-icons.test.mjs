import { describe, expect, it } from "vitest";
import { createRepository } from "./repository-fixture.mjs";
import { findUiIconMessages, validateUiIcons } from "./validate-ui-icons.mjs";

describe("interface icons", () => {
  it.each([
    "const a = <svg />;",
    "const a = <button>×</button>;",
    'const a = <Link href="/">{"→"}</Link>;',
    "const a = <Button><span>🗑️ Excluir</span></Button>;",
  ])("rejects %s", (content) => {
    expect(findUiIconMessages("example.tsx", content)).toHaveLength(1);
  });

  it.each([
    "const a = <p>2 × 2</p>;",
    "const a = <Button><Trash2 />Excluir</Button>;",
    'const a = <Button aria-label="+" />;',
  ])("accepts %s", (content) => {
    expect(findUiIconMessages("example.tsx", content)).toEqual([]);
  });

  it("accepts an SVG only in the brand artwork", () => {
    const svg = "export const A = () => <svg />;";
    const repositoryRoot = createRepository({
      "src/components/shared/brand/brand-mark/brand-mark.tsx": svg,
      "src/features/auth/ui/card/card.tsx": svg,
      "src/features/auth/ui/card/card.test.tsx": svg,
    });
    expect(validateUiIcons({ repositoryRoot }).map(({ file }) => file)).toEqual(
      ["src/features/auth/ui/card/card.tsx"],
    );
  });
});
