import { describe, expect, it } from "vitest";

export function getPravixBuildMessage(): string {
  return "Pravix Tech is ready";
}

describe("Pravix smoke test", () => {
  it("returns the expected project status", () => {
    expect(getPravixBuildMessage()).toBe("Pravix Tech is ready");
  });
});
