import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const source = readFileSync(new URL("../scripts/dev-server.js", import.meta.url), "utf8");

test("dev script serves the project over HTTP on port 8000", () => {
  assert.ok(pkg.scripts.dev, "missing dev script");
  assert.match(pkg.scripts.dev, /node scripts\/dev-server\.js/);
  assert.doesNotMatch(pkg.scripts.dev, /python/);
  assert.match(source, /DEFAULT_PORT\s*=\s*8000/);
});

test("check scripts run the mock audit", () => {
  for (const name of ["check", "check:mocks", "release:check"]) {
    assert.ok(pkg.scripts[name], `missing ${name} script`);
    assert.match(pkg.scripts[name], /scripts\/check-mocks\.js/);
  }
  assert.match(pkg.scripts["release:check"], /--fail-on-mock/);
});
