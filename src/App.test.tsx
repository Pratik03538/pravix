import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("Pravix Tech homepage", () => {
  const app = readFileSync("src/App.tsx", "utf8");
  const html = readFileSync("index.html", "utf8");
  const styles = readFileSync("src/style.css", "utf8");
  const renderer = readFileSync("scripts/render_brand_assets.py", "utf8");
  const brand = readFileSync("public/assets/brand-source.svg", "utf8");

  it("opens with the company message and the original hero artwork", () => {
    expect(app).toContain("Build smarter.");
    expect(app).toContain("Grow with technology.");
    expect(app).toContain("/assets/hero-tech-scene.webp");
    expect(app).toContain("CONCEPT VISUAL");
    expect(app).toContain("Start a project");
  });

  it("uses the P+V mark and generated transparent/animated brand assets", () => {
    expect(app).toContain("/assets/logo.png");
    expect(app).toContain("/assets/logo-animated.png");
    expect(brand).toContain('stroke="url(#pFill)"');
    expect(brand).toContain('stroke="url(#vFill)"');
    expect(brand).not.toContain("<text");
    expect(brand).not.toContain(">R</text>");
    expect(renderer).toContain("logo-lockup.png");
    expect(renderer).toContain("APNG frames");
  });

  it("keeps enquiry-form behaviour honest", () => {
    expect(app).toContain("Preview form only. Your details are not sent or stored by this page.");
    expect(app).toContain("No information was sent or saved.");
    expect(app).not.toContain("hello@pravix.tech");
    expect(app).not.toContain("mailto:");
  });

  it("includes responsive navigation, metadata and reduced-motion support", () => {
    expect(html).toContain("/assets/social-card.png");
    expect(html).not.toContain("\\n  <meta");
    expect(html).not.toContain("\\n  <link");
    expect(html).toContain("/assets/logo.png");
    expect(app).toContain('aria-controls="primary-navigation"');
    expect(styles).toContain("@media(max-width:760px)");
    expect(styles).toContain("prefers-reduced-motion:reduce");
    expect(styles).toContain(".hero-image-frame");
  });
});
