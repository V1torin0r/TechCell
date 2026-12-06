import { test } from "node:test";
import assert from "node:assert/strict";
import { buildWhatsAppUrl, buildPhoneUrl, composeHomeMessage, composeGlassMessage } from "../assets/js/contact.js";

test("buildWhatsAppUrl() returns the wa.me link with no message", () => {
  assert.equal(buildWhatsAppUrl(), "https://wa.me/5591993455018");
});

test("buildWhatsAppUrl() encodes the message", () => {
  assert.equal(buildWhatsAppUrl("Olá"), "https://wa.me/5591993455018?text=Ol%C3%A1");
});

test("buildPhoneUrl() returns the tel: link for the official number", () => {
  assert.equal(buildPhoneUrl(), "tel:+5591993455018");
});

test("composeHomeMessage keeps a placeholder only for the blank field", () => {
  assert.equal(
    composeHomeMessage("  Galaxy A54 ", ""),
    "Olá! Vim pelo site da TechCell. Modelo: Galaxy A54. Problema: ___. Posso mandar uma foto.",
  );
});

test("composeGlassMessage fixes the glass problem and asks for a photo", () => {
  assert.equal(
    composeGlassMessage("  iPhone 12 "),
    "Olá! Vim pelo site da TechCell. Meu vidro trincou, mas a tela funciona. Modelo: iPhone 12. Posso mandar uma foto?",
  );
  assert.equal(
    composeGlassMessage(""),
    "Olá! Vim pelo site da TechCell. Meu vidro trincou, mas a tela funciona. Modelo: ___. Posso mandar uma foto?",
  );
});
