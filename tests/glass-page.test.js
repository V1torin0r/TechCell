import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildWhatsAppUrl, buildPhoneUrl, composeGlassMessage } from "../assets/js/contact.js";

const html = readFileSync(new URL("../troca-de-vidro.html", import.meta.url), "utf8");
const manifest = JSON.parse(readFileSync(new URL("../content/mocks.json", import.meta.url), "utf8"));
const HANDOFF = composeGlassMessage("");
const anchors = html.match(/<a\b[^>]*href="https:\/\/wa\.me\/[^"]+"[^>]*>/g) ?? [];

test("glass page declares pt-BR and the local title", () => {
  assert.match(html, /<html[^>]*lang="pt-BR"/);
  assert.match(html, /<title>Troca de Vidro de Celular em Barcarena \| TechCell<\/title>/);
});

test("glass page states the exclusive claim and the comparator", () => {
  assert.match(html, /A única assistência de Barcarena que troca só o vidro/);
  assert.ok(html.includes("módulo"));
  assert.ok(html.includes("só o vidro"));
});

test("glass page carries the compact ficha with a model field only", () => {
  assert.match(html, /class="os-ticket[^"]*"[^>]*data-variant="glass"/);
  assert.match(html, /id="os-model"/);
  assert.ok(!html.includes('id="os-problem"'));
});

test("every glass WhatsApp CTA uses the glass handshake", () => {
  assert.ok(anchors.length >= 4);
  for (const anchor of anchors) {
    assert.match(anchor, /data-wa-cta/);
    const href = anchor.match(/href="([^"]+)"/)[1];
    assert.equal(href, buildWhatsAppUrl(HANDOFF));
  }
});

test("every glass phone href is the official number", () => {
  const hrefs = html.match(/href="tel:[^"]+"/g) ?? [];
  assert.ok(hrefs.length > 0);
  for (const h of hrefs) assert.equal(h.slice(6, -1), buildPhoneUrl());
});

test("the before/after gallery is listed in the manifest", () => {
  const ids = [...html.matchAll(/data-mock="([^"]+)"/g)].map((match) => match[1]).sort();
  assert.deepEqual(ids, ["glass-before-after-01", "glass-before-after-02"]);
  const manifestIds = manifest.items.map((item) => item.id);
  for (const id of ids) assert.ok(manifestIds.includes(id), `missing manifest id: ${id}`);
});

test("the FAQ uses native details/summary", () => {
  assert.ok((html.match(/<details/g) ?? []).length >= 6);
  assert.ok(html.includes("<summary>"));
});

test("the glass page links back to the home", () => {
  assert.match(html, /href="index\.html"/);
});
