import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("Pravix Tech homepage", () => {
  const app = readFileSync("src/App.tsx", "utf8");
  const html = readFileSync("index.html", "utf8");
  const styles = readFileSync("src/style.css", "utf8");
  const renderer = readFileSync("scripts/render_brand_assets.py", "utf8");
  const brand = readFileSync("public/assets/brand-source.svg", "utf8");

  it("presents the company services and connected workflow story", () => {
    expect(app).toContain("Websites & digital experiences");
    expect(app).toContain("Custom software & portals");
    expect(app).toContain("Business automation");
    expect(app).toContain("CRM & customer workflows");
    expect(app).toContain("Make the pieces");
    expect(app).toContain("Digital systems");
    expect(app).toContain("One connected view");
    expect(app).toContain("ILLUSTRATIVE WORKFLOW · NOT A LIVE PRODUCT");
  });

  it("uses a P+V lettermark and animated PNG asset, not the abstract symbol or old GIF", () => {
    expect(app).toContain("/assets/logo.png");
    expect(app).toContain("/assets/logo-animated.png");
    expect(app).toContain("Pravix Tech P and V logo");
    expect(app).toContain("/assets/logo-animated.png");
    expect(app).toContain("Pravix Tech P and V logo");
    expect(brand).toContain('font-weight="700"');
    expect(brand).toContain('fill="url(#pFill)">P</text>');
    expect(brand).toContain('fill="url(#vFill)">V</text>');
    expect(brand).not.toContain(">R</text>");
    expect(app).not.toContain("pravix-tech-logo.gif");
    expect(renderer).toContain("size = 512");
    expect(renderer).toContain("APNG frames");
  });

  it("does not claim the preview enquiry form sends or stores data", () => {
    expect(app).toContain("Preview form only. Your details are not sent or stored by this page.");
    expect(app).toContain("No information was sent or saved.");
    expect(app).not.toContain("hello@pravix.tech");
    expect(app).not.toContain("mailto:");
  });

  it("includes metadata, mobile navigation, reduced-motion and brand generation", () => {
    expect(html).toContain("/assets/social-card.png");
    expect(html).toContain("/assets/logo.png");
    expect(app).toContain('aria-controls="primary-navigation"');
    expect(styles).toContain("@media(max-width:760px)");
    expect(styles).toContain("prefers-reduced-motion:reduce");
  });
});
