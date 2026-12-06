import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../assets/css/styles.css", import.meta.url), "utf8");
const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const glass = readFileSync(new URL("../troca-de-vidro.html", import.meta.url), "utf8");

test("no infinite marquee remains", () => {
  assert.ok(!home.includes("ticker-track"));
  assert.ok(!glass.includes("ticker-track"));
  assert.doesNotMatch(css, /board-ticker/);
  assert.doesNotMatch(css, /animation:[^;]*infinite/);
});

test("glass motion is gated on no-preference", () => {
  const media = css.match(/@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{([\s\S]*?)\n\}/);
  assert.ok(media, "missing reduced-motion opt-in block");
  assert.match(media[1], /\.glass-crack[^}]*transition/);
  assert.ok(!/\.glass-crack[^}]*transition/.test(css.replace(media[0], "")), "glass motion leaks outside opt-in");
});

test("the glass pane is intact by default for reduced motion", () => {
  assert.match(css, /\.glass-pane\s+\.glass-crack\s*\{[^}]*stroke-dashoffset:\s*0/);
});
