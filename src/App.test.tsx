import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("Pravix test project", () => {
  it("contains the main application and service sections", () => {
    const app = readFileSync("src/App.tsx", "utf8");
    expect(app).toContain("Pravix");
    expect(app).toContain("Web Development");
    expect(app).toContain("Business Automation");
    expect(app).toContain("Custom Software");
  });

  it("uses an email input for the enquiry form", () => {
    const app = readFileSync("src/App.tsx", "utf8");
    expect(app).toContain('type="email"');
    expect(app).toContain("handleSubmit");
  });
});
