import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("page contains the accessible test form and interaction controls", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /id="lead-form"/);
  assert.match(html, /id="run-check"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /type="module" src="\.\/app\.js"/);
});

test("browser code renders submitted values as text, not HTML", async () => {
  const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
  assert.match(app, /textContent/);
  assert.doesNotMatch(app, /innerHTML/);
});
