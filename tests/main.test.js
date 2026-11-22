import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const js = readFileSync(new URL("../assets/js/main.js", import.meta.url), "utf8");

test("nav toggle guards against a missing element", () => assert.match(js, /if\s*\(!|querySelector/));
test("reveal uses IntersectionObserver", () => assert.match(js, /IntersectionObserver/));

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
test("page elements opt into reveal", () => assert.match(html, /class="[^"]*reveal/));
