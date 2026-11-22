import { test } from "node:test";
import assert from "node:assert/strict";
import { buildWhatsAppUrl, buildPhoneUrl } from "../assets/js/contact.js";

test("buildWhatsAppUrl() returns the wa.me link with no message", () => {
  assert.equal(buildWhatsAppUrl(), "https://wa.me/5591993455018");
});

test("buildWhatsAppUrl() encodes the message", () => {
  assert.equal(buildWhatsAppUrl("Olá"), "https://wa.me/5591993455018?text=Ol%C3%A1");
});

test("buildPhoneUrl() returns the tel: link for the official number", () => {
  assert.equal(buildPhoneUrl(), "tel:+5591993455018");
});
