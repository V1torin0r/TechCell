import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const glass = readFileSync(new URL("../troca-de-vidro.html", import.meta.url), "utf8");

function jsonLd(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1].trim()));
}

test("home JSON-LD is an ElectronicsStore with the real facts", () => {
  const [data] = jsonLd(home);
  assert.equal(data["@type"], "ElectronicsStore");
  assert.equal(data.telephone, "+5591993455018");
  assert.equal(data.address.postalCode, "67400-212");
  assert.equal(data.address.addressLocality, "Barcarena");
  assert.equal(data.openingHours, "Mo-Sa 08:00-18:00");
});

test("glass JSON-LD declares a Service and a FAQPage without fake proof", () => {
  const data = jsonLd(glass);
  const service = data.find((item) => item["@type"] === "Service");
  const faq = data.find((item) => item["@type"] === "FAQPage");
  assert.ok(service, "missing Service");
  assert.ok(faq, "missing FAQPage");
  assert.equal(service.provider.name, "TechCell");
  assert.equal(service.areaServed.name, "Barcarena");
  assert.ok(!glass.includes("AggregateRating"));
  assert.ok(!/"price"\s*:/.test(glass));
});

test("both pages carry Open Graph metadata and internal links", () => {
  for (const html of [home, glass]) {
    assert.match(html, /<meta property="og:title"/);
    assert.match(html, /<meta property="og:locale" content="pt_BR"/);
    assert.match(html, /<meta property="og:site_name" content="TechCell"/);
  }
  assert.match(home, /href="troca-de-vidro\.html"/);
  assert.match(glass, /href="index\.html"/);
});

test("no invented domain is published before hosting is decided", () => {
  for (const html of [home, glass]) {
    assert.ok(!/"url"\s*:\s*"https?:\/\//.test(html), "JSON-LD url must wait for the domain");
    assert.ok(!/<link rel="canonical"/.test(html), "canonical must wait for the domain");
  }
});
