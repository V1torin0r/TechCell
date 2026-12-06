import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildWhatsAppUrl, composeGlassMessage } from "../assets/js/contact.js";

const js = readFileSync(new URL("../assets/js/main.js", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("nav and reveal use progressive, guarded enhancement", () => {
  assert.match(js, /if\s*\(!|querySelector/);
  assert.match(js, /IntersectionObserver/);
  assert.match(html, /class="[^"]*reveal/);
});

const makeEl = (overrides = {}) => ({
  handlers: {},
  attrs: {},
  focused: false,
  dataset: {},
  classList: {
    set: new Set(),
    add(name) { this.set.add(name); },
    remove(name) { this.set.delete(name); },
    contains(name) { return this.set.has(name); },
  },
  addEventListener(type, fn) { this.handlers[type] = fn; },
  setAttribute(name, value) { this.attrs[name] = value; },
  contains() { return false; },
  focus() { this.focused = true; },
  ...overrides,
});

const makeDoc = (selectors = {}, docHandlers = {}) => ({
  readyState: "loading",
  querySelector(selector) { return selectors[selector] ?? null; },
  querySelectorAll(selector) { return selectors[selector] ?? []; },
  addEventListener(type, fn) { docHandlers[type] = fn; },
});

async function withDoc(doc, fn) {
  const previous = globalThis.document;
  globalThis.document = doc;
  try {
    return await fn();
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
}

test("nav toggle updates its accessible label on open and close", async () => {
  const button = makeEl();
  const nav = makeEl();
  await withDoc(makeDoc({ ".nav-toggle": button, ".site-nav": nav }), async () => {
    const { initNavToggle } = await import("../assets/js/main.js");
    initNavToggle();
    button.handlers.click();
    assert.equal(button.attrs["aria-expanded"], "true");
    assert.equal(button.attrs["aria-label"], "Fechar menu");
    assert.ok(nav.classList.contains("is-open"));
    button.handlers.click();
    assert.equal(button.attrs["aria-expanded"], "false");
    assert.equal(button.attrs["aria-label"], "Abrir menu");
    assert.ok(!nav.classList.contains("is-open"));
  });
});

test("Escape closes the menu and returns focus to the toggle", async () => {
  const button = makeEl();
  const nav = makeEl();
  const docHandlers = {};
  await withDoc(makeDoc({ ".nav-toggle": button, ".site-nav": nav }, docHandlers), async () => {
    const { initNavToggle } = await import("../assets/js/main.js");
    initNavToggle();
    button.handlers.click();
    docHandlers.keydown({ key: "Escape" });
    assert.ok(!nav.classList.contains("is-open"));
    assert.equal(button.attrs["aria-expanded"], "false");
    assert.ok(button.focused, "focus was not returned to the toggle");
  });
});

test("a click outside the header closes the menu", async () => {
  const button = makeEl();
  const nav = makeEl();
  const docHandlers = {};
  await withDoc(makeDoc({ ".nav-toggle": button, ".site-nav": nav }, docHandlers), async () => {
    const { initNavToggle } = await import("../assets/js/main.js");
    initNavToggle();
    button.handlers.click();
    docHandlers.click({ target: {} });
    assert.ok(!nav.classList.contains("is-open"));
    assert.equal(button.attrs["aria-label"], "Abrir menu");
  });
});

test("choosing a nav link closes the menu and resets its label", async () => {
  const button = makeEl();
  const nav = makeEl();
  await withDoc(makeDoc({ ".nav-toggle": button, ".site-nav": nav }), async () => {
    const { initNavToggle } = await import("../assets/js/main.js");
    initNavToggle();
    button.handlers.click();
    nav.handlers.click({ target: { closest: () => ({}) } });
    assert.ok(!nav.classList.contains("is-open"));
    assert.equal(button.attrs["aria-expanded"], "false");
    assert.equal(button.attrs["aria-label"], "Abrir menu");
  });
});

test("the sticky WhatsApp bar hides while the ticket is on screen", async () => {
  const bar = { hidden: false };
  const ticket = makeEl();
  let notify;
  class FakeObserver {
    constructor(callback) { notify = callback; }
    observe() {}
  }

  const previousWindow = globalThis.window;
  globalThis.window = { IntersectionObserver: FakeObserver };
  try {
    await withDoc(makeDoc({ ".mobile-cta": bar, ".os-ticket": ticket }), async () => {
      const { initStickyCta } = await import("../assets/js/main.js");
      initStickyCta();
      notify([{ isIntersecting: true }]);
      assert.equal(bar.hidden, true, "the sticky bar covered the ticket");
      notify([{ isIntersecting: false }]);
      assert.equal(bar.hidden, false, "the sticky bar stayed hidden after the ticket scrolled away");
    });
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
  }
});

const ticketFixture = (modelValue, problemValue) => {
  const ticket = makeEl();
  const model = { value: modelValue, focused: false, focus() { this.focused = true; } };
  const problem = { value: problemValue };
  const error = { hidden: true };
  const preview = { hidden: true };
  const previewText = { textContent: "" };
  const status = { hidden: true, textContent: "" };
  const firstCta = {
    href: "",
    handlers: {},
    addEventListener(t, fn) { this.handlers[t] = fn; },
    hasAttribute(name) { return name === "data-wa-ticket"; },
  };
  const secondCta = {
    href: "",
    handlers: {},
    addEventListener(t, fn) { this.handlers[t] = fn; },
    hasAttribute() { return false; },
  };
  const selectors = {
    ".os-ticket": ticket,
    "#os-model": model,
    "#os-problem": problem,
    "#os-error": error,
    "#os-preview": preview,
    "#os-preview-text": previewText,
    "#cta-status": status,
    "[data-wa-cta]": [firstCta, secondCta],
  };
  return { ticket, model, problem, error, preview, previewText, status, firstCta, secondCta, selectors };
};

test("composeMessage keeps a placeholder only for the field left blank", async () => {
  const { composeMessage } = await import("../assets/js/main.js");
  assert.equal(
    composeMessage("  Galaxy A54 ", ""),
    "Olá! Vim pelo site da TechCell. Modelo: Galaxy A54. Problema: ___. Posso mandar uma foto.",
  );
  assert.equal(
    composeMessage("", "não carrega"),
    "Olá! Vim pelo site da TechCell. Modelo: ___. Problema: não carrega. Posso mandar uma foto.",
  );
});

test("ticket fields compose one message for every WhatsApp CTA and preview it", async () => {
  const f = ticketFixture("iPhone 12", "tela quebrada");
  await withDoc(makeDoc(f.selectors), async () => {
    const { initTicket } = await import("../assets/js/main.js");
    initTicket();
    const message = "Olá! Vim pelo site da TechCell. Modelo: iPhone 12. Problema: tela quebrada. Posso mandar uma foto.";
    assert.equal(f.firstCta.href, buildWhatsAppUrl(message));
    assert.equal(f.secondCta.href, buildWhatsAppUrl(message));
    assert.equal(f.previewText.textContent, message);
    assert.equal(f.preview.hidden, false);

    f.model.value = "iPhone 13";
    f.ticket.handlers.input();
    const updated = "Olá! Vim pelo site da TechCell. Modelo: iPhone 13. Problema: tela quebrada. Posso mandar uma foto.";
    assert.equal(f.firstCta.href, buildWhatsAppUrl(updated));
    assert.equal(f.secondCta.href, buildWhatsAppUrl(updated));
  });
});

test("an empty ticket blocks its submit, shows the error and focuses the first field", async () => {
  const f = ticketFixture("", "   ");
  await withDoc(makeDoc(f.selectors), async () => {
    const { initTicket } = await import("../assets/js/main.js");
    initTicket();
    let prevented = false;
    f.firstCta.handlers.click({ preventDefault() { prevented = true; } });
    assert.ok(prevented, "the CTA opened WhatsApp with empty fields");
    assert.equal(f.error.hidden, false);
    assert.ok(f.model.focused);
    assert.equal(f.preview.hidden, true);
    assert.equal(f.status.hidden, true);
  });
});

test("a blocked section CTA explains itself in place and does not steal focus", async () => {
  const f = ticketFixture("", "");
  await withDoc(makeDoc(f.selectors), async () => {
    const { initTicket } = await import("../assets/js/main.js");
    initTicket();
    let prevented = false;
    f.secondCta.handlers.click({ preventDefault() { prevented = true; } });
    assert.ok(prevented, "the section CTA opened WhatsApp with empty fields");
    assert.equal(f.status.hidden, false);
    assert.match(f.status.textContent, /ticket acima/);
    assert.equal(f.error.hidden, true);
    assert.equal(f.model.focused, false);
  });
});

test("a partially filled ticket opens WhatsApp and clears a previous error", async () => {
  const f = ticketFixture("iPhone 12", "");
  await withDoc(makeDoc(f.selectors), async () => {
    const { initTicket } = await import("../assets/js/main.js");
    initTicket();
    f.error.hidden = false;
    f.status.hidden = false;
    let prevented = false;
    f.secondCta.handlers.click({ preventDefault() { prevented = true; } });
    assert.equal(prevented, false);
    assert.equal(f.error.hidden, true);
    assert.equal(f.status.hidden, true);
    assert.match(decodeURIComponent(new URL(f.secondCta.href).searchParams.get("text")), /Problema: ___\./);
  });
});

const glassTicketFixture = (modelValue) => {
  const ticket = makeEl({ dataset: { variant: "glass" } });
  const model = { value: modelValue, focused: false, focus() { this.focused = true; } };
  const error = { hidden: true };
  const preview = { hidden: true };
  const previewText = { textContent: "" };
  const status = { hidden: true, textContent: "" };
  const cta = {
    href: "",
    handlers: {},
    addEventListener(type, fn) { this.handlers[type] = fn; },
    hasAttribute(name) { return name === "data-wa-ticket"; },
  };
  return {
    ticket, model, error, preview, previewText, status, cta,
    selectors: {
      ".os-ticket": ticket,
      "#os-model": model,
      "#os-error": error,
      "#os-preview": preview,
      "#os-preview-text": previewText,
      "#cta-status": status,
      "[data-wa-cta]": [cta],
    },
  };
};

test("the glass ficha composes the glass message from the model alone", async () => {
  const f = glassTicketFixture("iPhone 12");
  await withDoc(makeDoc(f.selectors), async () => {
    const { initTicket } = await import("../assets/js/main.js");
    initTicket();
    assert.equal(f.cta.href, buildWhatsAppUrl(composeGlassMessage("iPhone 12")));
    assert.equal(f.previewText.textContent, composeGlassMessage("iPhone 12"));
    assert.equal(f.preview.hidden, false);
  });
});

test("an empty glass ficha blocks its submit and focuses the model", async () => {
  const f = glassTicketFixture("");
  await withDoc(makeDoc(f.selectors), async () => {
    const { initTicket } = await import("../assets/js/main.js");
    initTicket();
    let prevented = false;
    f.cta.handlers.click({ preventDefault() { prevented = true; } });
    assert.ok(prevented);
    assert.equal(f.error.hidden, false);
    assert.ok(f.model.focused);
  });
});

test("initMeasureRail writes scroll progress to the measure rail", async () => {
  const rail = { style: { value: "", setProperty(name, value) { this.value = value; } } };
  const board = { style: { setProperty() {} } };
  const services = makeEl({ getBoundingClientRect: () => ({ top: -100, height: 400 }) });
  const previousWindow = globalThis.window;
  globalThis.window = { innerHeight: 800, addEventListener() {}, requestAnimationFrame: (fn) => { fn(); return 1; } };
  try {
    await withDoc(makeDoc({ ".measure-rail": rail, "#servicos": services, ".senha-board": board }), async () => {
      const { initMeasureRail } = await import("../assets/js/main.js");
      initMeasureRail();
      assert.match(rail.style.value, /^\d\.\d{3}$/);
    });
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
  }
});

test("initGlassPane marks the pane intact when it enters the viewport", async () => {
  const pane = makeEl();
  let notify;
  class FakeObserver {
    constructor(callback) { notify = callback; }
    observe() {}
  }
  const previousWindow = globalThis.window;
  globalThis.window = { IntersectionObserver: FakeObserver };
  try {
    await withDoc(makeDoc({ ".glass-pane": pane }), async () => {
      const { initGlassPane } = await import("../assets/js/glass.js");
      initGlassPane();
      notify([{ isIntersecting: true }]);
      assert.ok(pane.classList.contains("is-intact"));
    });
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
  }
});
