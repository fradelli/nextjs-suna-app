import { describe, expect, it } from "vitest";
import {
  compareWithBaseline,
  removeFixed,
  toBaseline,
} from "./check-structure.mjs";

const oldImport = { file: "a.ts", message: "ui cannot import x." };
const newImport = { file: "a.ts", message: "ui cannot import y." };
const baseline = toBaseline([oldImport]);

describe("structure baseline", () => {
  it("accepts a known violation", () => {
    expect(compareWithBaseline([oldImport], baseline)).toEqual({
      added: [],
      fixed: [],
      grown: [],
    });
  });

  it("rejects a new violation in a file of the baseline", () => {
    expect(compareWithBaseline([oldImport, newImport], baseline).added).toEqual(
      [newImport],
    );
  });

  it("rejects one more repetition of a known violation", () => {
    expect(compareWithBaseline([oldImport, oldImport], baseline).added).toEqual(
      [oldImport],
    );
  });

  it("rejects a fixed violation that is still in the list", () => {
    expect(compareWithBaseline([], baseline).fixed).toEqual([oldImport]);
  });

  it("rejects a list that grew since the target branch", () => {
    const violations = [oldImport, newImport];
    expect(
      compareWithBaseline(violations, toBaseline(violations), baseline).grown,
    ).toEqual([newImport]);
  });

  it("removes fixed violations and never adds new ones", () => {
    expect(
      removeFixed([newImport], toBaseline([oldImport, newImport])),
    ).toEqual(toBaseline([newImport]));
    expect(removeFixed([oldImport, newImport], baseline)).toEqual(baseline);
  });
});
