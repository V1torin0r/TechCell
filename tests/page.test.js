import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildWhatsAppUrl, buildPhoneUrl } from "../assets/js/contact.js";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

const HANDSHAKE = "Olá! Vim pelo site da TechCell. Modelo: ___. Problema: ___. Posso mandar uma foto.";

test("page declares pt-BR", () => assert.match(html, /<html[^>]*lang="pt-BR"/));

test("title targets local search", () => {
  assert.match(html, /<title>Assistência de Celular em Barcarena \| TechCell<\/title>/);
});

test("meta description mentions Barcarena", () => {
  assert.match(html, /<meta name="description" content="[^"]*Barcarena[^"]*"/);
});

test("address is present verbatim", () => {
  assert.ok(html.includes("R. Olímpio Rodrigues, 943 - Barcarena, PA - CEP 68445-000"));
});

test("hours are present", () => {
  assert.ok(html.includes("Segunda a sábado"));
  assert.ok(html.includes("8h às 18h"));
});

test("WhatsApp link uses the exact official number", () => {
  assert.ok(html.includes("https://wa.me/5591993455018"));
  assert.ok(!html.includes("wa.me/5591985242860"));
});

test("phone link uses the exact official number", () => {
  assert.ok(html.includes("tel:+5591993455018"));
  assert.ok(!html.includes("tel:+5591985242860"));
});

test("all six service categories are present", () => {
  for (const name of [
    "Tela e estética", "Energia e carregamento", "Áudio, câmera e sensores",
    "Placa-mãe", "Software", "Complementares e preventivos",
  ]) assert.ok(html.includes(name), `missing: ${name}`);
});

test("trust facts are present", () => {
  for (const fact of [
    "Garantia no serviço", "Orçamento e diagnóstico gratuitos",
    "Pix", "débito e crédito", "Mais de 3 anos no mercado", "clientes fiéis",
  ]) assert.ok(html.includes(fact), `missing fact: ${fact}`);
});

test("Instagram link is present", () => {
  assert.ok(html.includes("https://www.instagram.com/techcell_ofc1/"));
});

test("map search link is present", () => {
  assert.match(html, /https:\/\/www\.google\.com\/maps\/search/);
});

test("testimonials are marked as placeholders", () => {
  assert.match(html, /PLACEHOLDER[\s\S]{0,120}depoimento/i);
});

test("logo has a non-empty alt", () => assert.match(html, /<img[^>]+alt="[^"]+"/));

test("section ids exist", () => {
  for (const id of ["inicio", "servicos", "produtos", "confianca", "depoimentos", "contato"])
    assert.ok(html.includes(`id="${id}"`), `missing: ${id}`);
});

test("head has og tags", () => {
  assert.match(html, /<meta property="og:title"/);
  assert.match(html, /<meta property="og:description"/);
});

test("every img has alt text", () => {
  const imgs = html.match(/<img[^>]*>/g) ?? [];
  assert.ok(imgs.length > 0);
  for (const img of imgs) assert.match(img, /alt="[^"]+"/);
});

test("skip link exists", () => assert.match(html, /<a[^>]+href="#servicos"[^>]*>[^<]*</));

test("skip target is focusable", () => assert.match(html, /id="servicos"[^>]*tabindex="-1"/));

test("JS-active class is set before render", () => {
  assert.match(html, /document\.documentElement\.classList\.add\("js"\)/);
});

test("every WhatsApp href matches the builder output", () => {
  const hrefs = html.match(/href="https:\/\/wa\.me\/[^"]+"/g) ?? [];
  assert.ok(hrefs.length > 0);
  const expected = buildWhatsAppUrl(HANDSHAKE);
  for (const h of hrefs) assert.equal(h.slice(6, -1), expected);
});

test("WhatsApp prefill asks for the model, the problem and a photo", () => {
  const hrefs = html.match(/href="https:\/\/wa\.me\/[^"]+"/g) ?? [];
  assert.ok(hrefs.length >= 4, "expected the sticky mobile CTA to add a fourth WhatsApp link");
  for (const h of hrefs) {
    const text = decodeURIComponent(new URL(h.slice(6, -1)).searchParams.get("text") ?? "");
    assert.match(text, /modelo/i);
    assert.match(text, /problema/i);
    assert.match(text, /foto/i);
  }
});

test("sticky mobile CTA uses the same WhatsApp handshake", () => {
  const bar = html.match(/<div class="mobile-cta"[\s\S]*?<\/div>/);
  assert.ok(bar, "missing sticky mobile CTA");
  const href = bar[0].match(/href="(https:\/\/wa\.me\/[^"]+)"/);
  assert.ok(href, "sticky CTA has no WhatsApp link");
  assert.equal(href[1], buildWhatsAppUrl(HANDSHAKE));
});

test("every phone href matches the builder output", () => {
  const hrefs = html.match(/href="tel:[^"]+"/g) ?? [];
  assert.ok(hrefs.length > 0);
  for (const h of hrefs) assert.equal(h.slice(6, -1), buildPhoneUrl());
});

test("structured data and keywords are present", () => {
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /"@type":\s*"AutoRepair"/);
  assert.match(html, /"openingHours"/);
  assert.match(html, /<meta name="keywords"/);
});

test("service copy matches the reference list", () => {
  assert.ok(html.includes("botões físicos e flex"));
  assert.ok(html.includes("backup e transferência de dados"));
  assert.ok(html.includes("microssoldagem"));
});

test("navigation stays usable when JavaScript is disabled", () => {
  const noscript = html.match(/<noscript>([\s\S]*?)<\/noscript>/);
  assert.ok(noscript, "missing noscript fallback");
  assert.match(noscript[1], /\.site-nav\s*\{[^}]*display:\s*flex/);
  assert.match(noscript[1], /\.nav-toggle\s*\{[^}]*display:\s*none/);
});
