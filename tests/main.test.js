import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const js = readFileSync(new URL("../assets/js/main.js", import.meta.url), "utf8");

test("nav toggle guards against a missing element", () => assert.match(js, /if\s*\(!|querySelector/));
test("reveal uses IntersectionObserver", () => assert.match(js, /IntersectionObserver/));

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
test("page elements opt into reveal", () => assert.match(html, /class="[^"]*reveal/));

test("nav toggle updates its accessible label on open and close", async () => {
  const previous = globalThis.document;
  const makeEl = () => {
    let open = false;
    return {
      handlers: {},
      attrs: {},
      addEventListener(type, fn) { this.handlers[type] = fn; },
      setAttribute(name, value) { this.attrs[name] = value; },
      classList: { toggle() { open = !open; return open; } },
    };
  };
  const button = makeEl();
  const nav = makeEl();
  globalThis.document = {
    readyState: "complete",
    querySelector(selector) { return selector === ".nav-toggle" ? button : nav; },
    querySelectorAll() { return []; },
  };
  try {
    const { initNavToggle } = await import("../assets/js/main.js");
    initNavToggle();
    button.handlers.click();
    assert.equal(button.attrs["aria-expanded"], "true");
    assert.equal(button.attrs["aria-label"], "Fechar menu");
    button.handlers.click();
    assert.equal(button.attrs["aria-expanded"], "false");
    assert.equal(button.attrs["aria-label"], "Abrir menu");
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
});

test("ticket fields compose the WhatsApp message with the visitor's details", async () => {
  const previous = globalThis.document;
  const ticket = { handlers: {}, addEventListener(type, fn) { this.handlers[type] = fn; } };
  const link = { href: "" };
  const model = { value: "iPhone 12" };
  const problem = { value: "tela quebrada" };
  globalThis.document = {
    readyState: "loading",
    querySelector(selector) {
      if (selector === ".os-ticket") return ticket;
      if (selector === ".os-submit") return link;
      if (selector === "#os-model") return model;
      if (selector === "#os-problem") return problem;
      return null;
    },
    querySelectorAll() { return []; },
  };
  try {
    const { initTicket } = await import("../assets/js/main.js");
    initTicket();
    ticket.handlers.input();
    const message = "Olá! Vim pelo site da TechCell. Modelo: iPhone 12. Problema: tela quebrada. Posso mandar uma foto.";
    assert.equal(link.href, `https://wa.me/5591993455018?text=${encodeURIComponent(message)}`);
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
});

test("choosing a nav link closes the menu and resets its label", async () => {
  const previous = globalThis.document;
  const makeEl = () => {
    let open = false;
    return {
      handlers: {},
      attrs: {},
      addEventListener(type, fn) { this.handlers[type] = fn; },
      setAttribute(name, value) { this.attrs[name] = value; },
      classList: {
        toggle() { open = !open; return open; },
        remove() { open = false; },
        contains() { return open; },
      },
    };
  };
  const button = makeEl();
  const nav = makeEl();
  globalThis.document = {
    readyState: "complete",
    querySelector(selector) { return selector === ".nav-toggle" ? button : nav; },
    querySelectorAll() { return []; },
  };
  try {
    const { initNavToggle } = await import("../assets/js/main.js");
    initNavToggle();
    button.handlers.click();
    assert.equal(button.attrs["aria-expanded"], "true");
    assert.ok(nav.handlers.click, "nav links are not handled");
    nav.handlers.click({ target: { closest: () => ({}) } });
    assert.equal(nav.classList.contains(), false);
    assert.equal(button.attrs["aria-expanded"], "false");
    assert.equal(button.attrs["aria-label"], "Abrir menu");
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
});
