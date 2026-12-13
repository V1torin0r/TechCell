import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("PRODUCT.md records the glass differentiator and the mock policy", () => {
  const product = read("PRODUCT.md");
  assert.match(product, /troca só do vidro/i);
  assert.match(product, /Barcarena/);
  assert.match(product, /mock/i);
});

test("DESIGN.md records the Ateliê de precisão direction and the glass page", () => {
  const design = read("DESIGN.md");
  assert.match(design, /Ateliê de precisão/);
  assert.match(design, /troca-de-vidro/);
});

test("CONTENT.md lists the two mock IDs and the missing real assets", () => {
  const content = read("docs/CONTENT.md");
  assert.match(content, /glass-before-after-01/);
  assert.match(content, /glass-before-after-02/);
  assert.match(content, /Foto real/i);
});

test("AGENTS.md names the release gate", () => {
  assert.match(read("AGENTS.md"), /npm run release:check/);
});
