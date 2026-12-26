import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseURL = process.env.PRAVIX_PREVIEW_URL;
if (!baseURL) throw new Error("PRAVIX_PREVIEW_URL is required.");

const artifactDir = path.resolve("artifacts/visual-qa");
await fs.mkdir(artifactDir, { recursive: true });

const failures = [];
const consoleErrors = [];
const failedAssetResponses = [];
const warnings = [];

async function openLivePreview(page) {
  let lastError;
  for (let attempt = 1; attempt <= 18; attempt += 1) {
    try {
      const response = await page.goto(baseURL, {
        waitUntil: "domcontentloaded",
        timeout: 30000,
      });
      if (response && response.status() >= 200 && response.status() < 400) {
        await page.locator("h1#hero-title").waitFor({ state: "visible", timeout: 15000 });
        await page.waitForTimeout(1200);
        return response.status();
      }
      lastError = new Error("Preview returned HTTP " + (response?.status() ?? "no response"));
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }
  throw new Error("Live preview did not become ready: " + (lastError?.message ?? "unknown error"));
}

async function revealFullPage(page) {
  await page.evaluate(async () => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    const step = Math.max(320, Math.floor(window.innerHeight * 0.7));
    const maxScroll = root.scrollHeight;
    for (let y = 0; y < maxScroll; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 180));
    }
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousScrollBehavior;
  });
  await page.waitForTimeout(650);
}

const browser = await chromium.launch({ headless: true });
try {
  const desktop = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
  });
  desktop.on("pageerror", (error) => consoleErrors.push("desktop pageerror: " + error.message));
  desktop.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push("desktop console: " + message.text());
  });
  desktop.on("response", (response) => {
    if (response.status() >= 400 && new URL(response.url()).origin === new URL(baseURL).origin) {
      failedAssetResponses.push({ viewport: "desktop", status: response.status(), url: response.url() });
    }
  });

  const desktopStatus = await openLivePreview(desktop);
  await desktop.evaluate(() => document.fonts?.ready);
  await desktop.screenshot({ path: path.join(artifactDir, "desktop-hero.png"), animations: "disabled" });
  await revealFullPage(desktop);
  await desktop.screenshot({
    path: path.join(artifactDir, "desktop-fullpage.png"),
    fullPage: true,
    animations: "disabled",
  });

  const desktopMetrics = await desktop.evaluate(() => {
    const rect = (element) => {
      const box = element?.getBoundingClientRect();
      return box ? {
        x: Math.round(box.x), y: Math.round(box.y),
        width: Math.round(box.width), height: Math.round(box.height),
        right: Math.round(box.right), bottom: Math.round(box.bottom),
      } : null;
    };
    const hero = document.querySelector(".hero");
    const heading = document.querySelector("#hero-title");
    const heroImage = document.querySelector(".hero-image-frame img");
    const logo = document.querySelector("header img[src*='logo.png']");
    const imageInfo = (image) => image ? {
      src: image.currentSrc || image.src,
      complete: image.complete,
      naturalWidth: image.naturalWidth,
      naturalHeight: image.naturalHeight,
    } : null;
    return {
      title: document.title,
      heading: heading?.innerText?.replace(/\s+/g, " ").trim() ?? null,
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      hero: rect(hero),
      headingBounds: rect(heading),
      heroImageBounds: rect(heroImage),
      heroImage: imageInfo(heroImage),
      logo: imageInfo(logo),
      navLinks: [...document.querySelectorAll("#primary-navigation a")].map((a) => ({
        text: a.innerText.trim(),
        visible: !!(a.offsetWidth || a.offsetHeight || a.getClientRects().length),
      })),
    };
  });

  if (!desktopMetrics.heading) failures.push("Desktop hero heading is missing.");
  if (desktopMetrics.documentWidth > desktopMetrics.viewportWidth + 1) failures.push("Desktop page has horizontal overflow.");
  if (!desktopMetrics.heroImage?.complete || desktopMetrics.heroImage.naturalWidth < 450) failures.push("Desktop hero image failed to load.");
  if (desktopMetrics.heroImage?.naturalWidth < 900) warnings.push("Hero artwork is only " + desktopMetrics.heroImage.naturalWidth + "px wide; a 2x retina export is recommended.");
  if (!desktopMetrics.logo?.complete || desktopMetrics.logo.naturalWidth < 256) failures.push("Header P+V logo failed to load.");
  if (desktopMetrics.headingBounds && desktopMetrics.headingBounds.right > desktopMetrics.viewportWidth + 1) failures.push("Desktop hero heading extends beyond the viewport.");
  if (desktopMetrics.navLinks.filter((link) => link.visible).length < 4) failures.push("Desktop primary navigation is not fully visible.");

  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  mobile.on("pageerror", (error) => consoleErrors.push("mobile pageerror: " + error.message));
  mobile.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push("mobile console: " + message.text());
  });
  mobile.on("response", (response) => {
    if (response.status() >= 400 && new URL(response.url()).origin === new URL(baseURL).origin) {
      failedAssetResponses.push({ viewport: "mobile", status: response.status(), url: response.url() });
    }
  });

  const mobileStatus = await openLivePreview(mobile);
  await mobile.evaluate(() => document.fonts?.ready);
  await mobile.screenshot({ path: path.join(artifactDir, "mobile-hero.png"), animations: "disabled" });
  await revealFullPage(mobile);
  await mobile.screenshot({
    path: path.join(artifactDir, "mobile-fullpage.png"),
    fullPage: true,
    animations: "disabled",
  });

  const mobileMetrics = await mobile.evaluate(() => {
    const heading = document.querySelector("#hero-title");
    const heroImage = document.querySelector(".hero-image-frame img");
    const toggle = document.querySelector(".menu-toggle");
    const rect = (element) => {
      const box = element?.getBoundingClientRect();
      return box ? {
        x: Math.round(box.x), y: Math.round(box.y),
        width: Math.round(box.width), height: Math.round(box.height),
        right: Math.round(box.right), bottom: Math.round(box.bottom),
      } : null;
    };
    return {
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      heading: heading?.innerText?.replace(/\s+/g, " ").trim() ?? null,
      headingBounds: rect(heading),
      heroImage: heroImage ? {
        complete: heroImage.complete,
        naturalWidth: heroImage.naturalWidth,
        naturalHeight: heroImage.naturalHeight,
      } : null,
      menuToggleExists: !!toggle,
      menuToggleVisible: !!toggle && !!(toggle.offsetWidth || toggle.offsetHeight),
    };
  });

  if (!mobileMetrics.heading) failures.push("Mobile hero heading is missing.");
  if (mobileMetrics.documentWidth > mobileMetrics.viewportWidth + 1 || mobileMetrics.bodyWidth > mobileMetrics.viewportWidth + 1) failures.push("Mobile page has horizontal overflow.");
  if (!mobileMetrics.heroImage?.complete || mobileMetrics.heroImage.naturalWidth < 450) failures.push("Mobile hero image failed to load.");
  if (!mobileMetrics.menuToggleExists || !mobileMetrics.menuToggleVisible) failures.push("Mobile navigation toggle is missing or hidden.");

  if (mobileMetrics.menuToggleExists) {
    await mobile.locator(".menu-toggle").click();
    await mobile.waitForTimeout(250);
    const expanded = await mobile.locator(".menu-toggle").getAttribute("aria-expanded");
    const visibleNavLinks = await mobile.locator("#primary-navigation a:visible").count();
    await mobile.screenshot({
      path: path.join(artifactDir, "mobile-menu-open.png"),
      fullPage: true,
      animations: "disabled",
    });
    if (expanded !== "true" || visibleNavLinks < 4) failures.push("Mobile navigation did not open and expose its links.");
  }

  const report = {
    previewURL: baseURL,
    checkedAt: new Date().toISOString(),
    desktopHTTPStatus: desktopStatus,
    mobileHTTPStatus: mobileStatus,
    desktop: desktopMetrics,
    mobile: mobileMetrics,
    failedAssetResponses,
    consoleErrors,
    warnings,
    failures,
    result: failures.length === 0 ? (warnings.length ? "PASS_WITH_WARNINGS" : "PASS") : "FAIL",
  };
  await fs.writeFile(path.join(artifactDir, "report.json"), JSON.stringify(report, null, 2));

  console.log(JSON.stringify(report, null, 2));
  if (failures.length > 0) process.exitCode = 1;
} finally {
  await browser.close();
}
