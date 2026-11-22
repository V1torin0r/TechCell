import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../assets/css/styles.css", import.meta.url), "utf8");

test("palette tokens are declared", () => {
  for (const [name, value] of Object.entries({
    green: "#75DD02", ink: "#0C1014", white: "#FFFFFF", gray: "#666666", "gray-light": "#D9D9D9",
  })) assert.match(css, new RegExp(`--color-${name}:\\s*${value}`));
});

test("discarded color is not used", () => assert.ok(!css.includes("0D4715")));
test("styles are mobile-first", () => assert.match(css, /@media[^{]*max-width/));

test("services render as a responsive grid", () => assert.match(css, /display:\s*grid/));
test("header is sticky", () => assert.match(css, /position:\s*sticky/));
test("CTA uses ink on green", () => {
  const cta = css.match(/\.btn-primary\s*{[^}]+}/);
  assert.ok(cta, "missing .btn-primary");
  assert.match(cta[0], /background:\s*var\(--color-green\)/);
  assert.match(cta[0], /color:\s*var\(--color-ink\)/);
});

test("reveal hidden state is gated on JS", () => {
  assert.match(css, /\.js\s+\.reveal\s*\{/);
  assert.ok(!/(^|\n)\s*\.reveal\s*\{/.test(css));
});

test("header logo is compact and sections offset for the sticky header", () => {
  assert.match(css, /\.brand img\s*\{[^}]*height:\s*\d+px/);
  assert.match(css, /section\[id\]\s*\{[^}]*scroll-margin-top/);
});
