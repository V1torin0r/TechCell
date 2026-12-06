import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildWhatsAppUrl, buildPhoneUrl } from "../assets/js/contact.js";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

const HANDSHAKE = "Olá! Vim pelo site da TechCell. Modelo: ___. Problema: ___. Posso mandar uma foto.";
const whatsappAnchors = html.match(/<a\b[^>]*href="https:\/\/wa\.me\/[^"]+"[^>]*>/g) ?? [];

test("page declares pt-BR", () => assert.match(html, /<html[^>]*lang="pt-BR"/));

test("title targets local search", () => {
  assert.match(html, /<title>Assistência de Celular em Barcarena \| TechCell<\/title>/);
});

test("meta description mentions Barcarena", () => {
  assert.match(html, /<meta name="description" content="[^"]*Barcarena[^"]*"/);
});

test("address is present verbatim", () => {
  assert.ok(html.includes("Jerônimo Pimentel, 1215 - Barcarena, PA - CEP 67400-212"));
  assert.ok(html.includes('"streetAddress": "Jerônimo Pimentel, 1215"'));
  assert.ok(html.includes('"postalCode": "67400-212"'));
  assert.ok(html.includes("query=Jer%C3%B4nimo+Pimentel,+1215,+Barcarena,+PA"));
  assert.ok(!html.includes("Olímpio Rodrigues"));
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

test("hero offers a secondary call path and keeps the sticky CTA secondary", () => {
  assert.match(html, /class="os-call" href="tel:\+5591993455018"/);
  assert.match(html, /class="btn btn-ink"[^>]*data-wa-cta/);
  assert.match(html, /id="cta-status"[^>]*role="status"/);
  assert.match(html, /class="os-ticket[^"]*" role="region" aria-labelledby="os-ticket-title"/);
  assert.match(html, /data-wa-cta data-wa-ticket/);
});

test("social proof is verifiable, not invented", () => {
  assert.match(html, /<section id="prova" class="proof">/);
  assert.match(html, /Prova que dá para conferir/);
  assert.ok(!html.includes("PLACEHOLDER"));
  assert.ok(!html.includes("O que dizem os clientes"));
  assert.ok(!/— Cliente, Barcarena/.test(html));
});

test("no repeated or illustrative ticket states", () => {
  assert.ok(!html.includes("Atendimento aberto"));
  assert.ok(!html.includes("Em análise"));
  assert.ok(!html.includes("ticket-state"));
});

test("logo has a non-empty alt and a wordmark lockup", () => {
  assert.match(html, /<img[^>]+alt="[^"]+"/);
  assert.match(html, /class="brand-wordmark"/);
});

test("the home carries the new section map", () => {
  for (const id of ["inicio", "vidro", "servicos", "como-funciona", "confianca", "prova", "produtos", "contato"]) {
    assert.ok(html.includes(`id="${id}"`), `missing: ${id}`);
  }
});

test("the home links to the glass page and states the Barcarena claim", () => {
  assert.match(html, /href="troca-de-vidro\.html"/);
  assert.match(html, /A única assistência de Barcarena que troca só o vidro/);
});

test("the home explains the four-step process", () => {
  for (const step of ["Você conta o problema", "Diagnóstico e orçamento gratuitos", "Você autoriza", "Reparo com garantia"]) {
    assert.ok(html.includes(step), `missing step: ${step}`);
  }
});

test("the old marquee is gone from the home", () => {
  assert.ok(!html.includes("ticker-track"));
  assert.ok(!html.includes("ticker-window"));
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
  assert.ok(whatsappAnchors.length >= 5, "expected the header, ticket, products, contact and sticky CTAs");
  for (const anchor of whatsappAnchors) {
    const href = anchor.match(/href="([^"]+)"/)[1];
    assert.equal(href, buildWhatsAppUrl(HANDSHAKE));
  }
});

test("every WhatsApp CTA opts into the shared ticket message", () => {
  assert.ok(whatsappAnchors.length >= 5);
  for (const anchor of whatsappAnchors) assert.match(anchor, /data-wa-cta/);
});

test("WhatsApp prefill asks for the model, the problem and a photo", () => {
  for (const anchor of whatsappAnchors) {
    const href = anchor.match(/href="([^"]+)"/)[1];
    const text = decodeURIComponent(new URL(href).searchParams.get("text") ?? "");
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

test("ticket fields are bounded and described by the error", () => {
  assert.match(html, /id="os-model"[^>]*maxlength="120"[^>]*aria-describedby="os-error"/);
  assert.match(html, /id="os-problem"[^>]*maxlength="300"[^>]*aria-describedby="os-error"/);
  assert.match(html, /id="os-error"[^>]*role="alert"/);
  assert.match(html, /id="os-preview"[^>]*hidden/);
});

test("structured data describes a cell-phone repair store in Barcarena", () => {
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /"@type":\s*"ElectronicsStore"/);
  assert.match(html, /"areaServed"/);
  assert.match(html, /"Barcarena"/);
  assert.match(html, /"sameAs":\s*\["https:\/\/www\.instagram\.com\/techcell_ofc1\/"\]/);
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
