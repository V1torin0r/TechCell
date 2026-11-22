import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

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
