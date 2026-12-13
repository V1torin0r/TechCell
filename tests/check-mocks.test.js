import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { auditMocks } from "../scripts/check-mocks.js";

async function fixture({ html = "", manifest = { version: 1, items: [] } } = {}) {
  const root = await mkdtemp(join(tmpdir(), "techcell-mocks-"));
  await mkdir(join(root, "content"), { recursive: true });
  await writeFile(join(root, "index.html"), html);
  await writeFile(join(root, "content/mocks.json"), JSON.stringify(manifest));
  return { root, cleanup: () => rm(root, { recursive: true, force: true }) };
}

test("an unlisted data-mock id fails the audit", async () => {
  const { root, cleanup } = await fixture({ html: '<figure data-mock="glass-before-after-01"></figure>' });
  try {
    const report = await auditMocks({ root });
    assert.deepEqual(report.found.map((item) => item.id), ["glass-before-after-01"]);
    assert.deepEqual(report.missingFromManifest, ["glass-before-after-01"]);
    assert.equal(report.ok, false);
  } finally { await cleanup(); }
});

test("a listed mock passes the report but fails the release gate", async () => {
  const manifest = { version: 1, items: [{ id: "glass-before-after-01", page: "troca-de-vidro.html", type: "image", note: "replace" }] };
  const { root, cleanup } = await fixture({ html: '<figure data-mock="glass-before-after-01"></figure>', manifest });
  try {
    assert.equal((await auditMocks({ root })).ok, true);
    assert.equal((await auditMocks({ root, failOnMock: true })).ok, false);
  } finally { await cleanup(); }
});

test("a manifest entry with no matching data-mock is reported as unused", async () => {
  const manifest = { version: 1, items: [{ id: "ghost", page: "x", type: "image", note: "" }] };
  const { root, cleanup } = await fixture({ manifest });
  try {
    assert.deepEqual((await auditMocks({ root })).unusedInManifest, ["ghost"]);
  } finally { await cleanup(); }
});

test("the CLI exits 1 when --fail-on-mock finds a mock", async () => {
  const manifest = { version: 1, items: [{ id: "x", page: "index.html", type: "image", note: "" }] };
  const { root, cleanup } = await fixture({ html: '<p data-mock="x"></p>', manifest });
  try {
    const script = fileURLToPath(new URL("../scripts/check-mocks.js", import.meta.url));
    const result = spawnSync(process.execPath, [script, "--root", root, "--fail-on-mock"], { encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.match(result.stdout + result.stderr, /x/);
  } finally { await cleanup(); }
});
