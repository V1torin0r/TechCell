# TechCell Brand Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Evolve the TechCell landing into a two-page brand site — a home storefront and a dedicated glass-only repair page — in the "Ateliê de precisão" direction, with a mock-content audit harness, while keeping the static no-build stack.

**Architecture:** Static HTML5 + CSS3 + vanilla ES modules. `index.html` and `troca-de-vidro.html` share `assets/css/styles.css`, `assets/js/contact.js` and `assets/js/main.js`; the glass page adds `assets/js/glass.js`. Real product facts stay verbatim. Only missing proof (before/after images) is mocked, tagged with `data-mock`, listed in `content/mocks.json`, and blocked for release by `scripts/check-mocks.js`.

**Tech Stack:** HTML5, CSS3, vanilla ES modules, Node built-in test runner (`node --test`), no dependencies, no build step.

**Spec:** `docs/superpowers/specs/2026-12-06-techcell-brand-site-design.md`

## Before You Start

- Read `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, `docs/CONTENT.md`, `docs/DECISIONS.md` and the spec before touching code.
- Work on a new branch `feat/brand-site` (or an isolated worktree) cut from `feat/live-senha-board`.
- Git identity is not configured in this environment. Use the repository's existing author identity for commits: `git -c user.name='Kauã Vitorino' -c user.email='144449721+V1torin0r@users.noreply.github.com' commit ...`.
- Never add `.opencode/` to a commit; it is local tooling.
- The design doc is already committed as `4db5563`.

## Global Constraints

- Static HTML5 + CSS3 + vanilla ES modules. No framework, bundler, CDN, backend, database, or runtime npm dependency; no build step.
- Language is pt-BR; all customer-facing copy is Portuguese.
- Single official attendance number, used for WhatsApp and calls: **`(91) 99345-5018`** → `https://wa.me/5591993455018` and `tel:+5591993455018`. The `(91) 98524-2860` in the logo art is never a contact.
- Address: **`Jerônimo Pimentel, 1215 - Barcarena, PA - CEP 67400-212`**.
- Hours: **`Segunda a sábado, 8h às 18h`**.
- Instagram: `https://www.instagram.com/techcell_ofc1/`.
- Palette is binding: lime `#75DD02`, ink `#0C1014`, white `#FFFFFF`, graphite `#666666`, bench line `#D9D9D9`, paper tint `#F7F8F5`. `#0D4715` is discarded.
- Lime is emitted light/action/identity only; never body text on white. Text on lime is ink. Keep lime at or under 10% of any viewport.
- Flat by default: no shadows, no decorative gradients, no glow. Accent is a single 3px edge. Radius split: 2px paper, 4px panels, 6px controls.
- One H1 per page; no eyebrow above a heading. Prose stays in the sans system stack; readouts, numerals and labels stay in the monospace system stack.
- Mobile-first: holds at 360px with no horizontal scroll; every interactive target is at least 44px tall.
- WCAG AA, visible focus, keyboard navigation, skip link, semantic landmarks, non-empty alt text.
- Content works with JavaScript disabled; scripts are progressive enhancement only.
- Respect `prefers-reduced-motion: reduce`; all motion lives inside the single `@media (prefers-reduced-motion: no-preference)` block.
- No infinite marquee or `animation: ... infinite`.
- No webfont, no external request, no analytics, no cookies.
- No invented facts. Mock content is allowed only for missing proof, must carry `data-mock`, must be listed in `content/mocks.json`, and must fail `npm run release:check`.
- No stock or invented photography. Decorative glass is SVG/CSS illustration, not a simulated photo.
- No map embed, no Google reviews and no Google Business Profile claims; only an address link to Google Maps search.
- No testimonial quotes, shop photos, warranty term, price list, customer counts or Google reviews until supplied and authorized.
- The exclusivity claim is scoped to **Barcarena**: "A única assistência de Barcarena que troca só o vidro." Do not widen it to "região", "Brasil" or "melhor do estado".
- `troca-de-vidro.html` lives at the repository root, with relative `assets/...` paths, so the site stays portable to any static host and subdirectory.

## Review Focus

1. **Mock content leaking as fact.** A `data-mock` item missing from the manifest, or a release build with any mock still present, must fail. → Task 1 tests + Task 4 manifest test + Task 8 `release:check`.
2. **Empty-field WhatsApp CTA.** On both pages, an empty ficha must block the send, explain in place, and compose one consistent message across every CTA. → Task 2 tests + Task 4 CTA test.
3. **360px overflow and sticky bar.** The new comparator, FAQ and ficha must not scroll horizontally, and the sticky bar must not cover the ficha or footer. → Task 3/4 CSS tests + Task 8 manual check.
4. **Reduced motion and no-JS.** The glass animation, measure rail, nav, FAQ and CTAs must remain usable when motion is reduced or JavaScript is off. → Task 5 tests + Task 8 manual check.
5. **Exclusivity drift.** The Barcarena claim must stay identical across home copy, glass page copy, titles, meta descriptions and JSON-LD; no regional or superlative variant. → Task 3/4/6 tests.

---

## File Structure

```
index.html                                  home storefront
troca-de-vidro.html                         glass-only page
assets/css/styles.css                       shared visual system
assets/js/contact.js                        official links + message builders
assets/js/main.js                           nav, ficha, sticky bar, reveal, measure rail
assets/js/glass.js                          glass-pane entrance motion
assets/img/                                 logo, favicon, SVG art
content/mocks.json                          mock-content manifest
scripts/check-mocks.js                      mock audit + release gate
tests/check-mocks.test.js                   audit unit tests
tests/contact.test.js                       message builders
tests/main.test.js                          ficha, nav, sticky bar, measure rail
tests/page.test.js                          home structure and facts
tests/glass-page.test.js                    glass page structure and CTAs
tests/motion.test.js                        glass motion and no-marquee guards
tests/seo.test.js                           titles, meta, JSON-LD, internal links
tests/css.test.js                           tokens, layout, reduced motion
tests/docs.test.js                          PRODUCT/DESIGN/CONTENT/AGENTS contracts
AGENTS.md                                   harness entry point
docs/CONTENT.md                             real/mock/missing inventory
docs/DECISIONS.md                           ADR log
docs/superpowers/specs/2026-12-06-...md     approved design
docs/superpowers/plans/2026-12-06-...md     this plan
```

---

### Task 1: Mock-Content Audit Harness

**Files:**
- Create: `content/mocks.json`
- Create: `scripts/check-mocks.js`
- Create: `tests/check-mocks.test.js`
- Create: `AGENTS.md`
- Create: `docs/CONTENT.md`
- Create: `docs/DECISIONS.md`
- Modify: `package.json`
- Modify: `tests/package.test.js`

**Interfaces:**
- `auditMocks({ root, failOnMock = false }) -> Promise<{ manifest, found, missingFromManifest, unusedInManifest, ok }>`
  - `found`: `Array<{ id: string, file: string }>`
  - `missingFromManifest`: `string[]` (IDs found in HTML but absent from the manifest)
  - `unusedInManifest`: `string[]` (IDs in the manifest but absent from HTML)
  - `ok`: `missingFromManifest.length === 0 && (!failOnMock || found.length === 0)`
- Manifest shape: `{ "version": 1, "items": [{ "id": string, "page": string, "type": string, "note": string }] }`
- CLI: `node scripts/check-mocks.js [--fail-on-mock] [--root <path>]`; exits `1` when `ok` is false.
- npm scripts:
  - `"check:mocks": "node scripts/check-mocks.js"`
  - `"check": "node --test && node scripts/check-mocks.js"`
  - `"release:check": "node --test && node scripts/check-mocks.js --fail-on-mock"`

- [ ] **Step 1: Write the failing audit tests**

```js
// tests/check-mocks.test.js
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
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test tests/check-mocks.test.js`
Expected: FAIL because `scripts/check-mocks.js` does not exist.

- [ ] **Step 3: Implement `scripts/check-mocks.js`**

Export `auditMocks` and run the CLI only when invoked directly. Scan every `*.html` under `root`, skipping `.git`, `node_modules` and `.opencode`; collect `data-mock="..."` with a regex that also records the file. Read `content/mocks.json`; validate the shape; compute the report. Print a short report and set `process.exitCode = 1` when `ok` is false.

- [ ] **Step 4: Run the test to verify it passes**

Run: `node --test tests/check-mocks.test.js`
Expected: PASS (4 tests).

- [ ] **Step 5: Add the manifest, harness docs and npm scripts**

Create `content/mocks.json` with an empty `items` array (the glass page adds its IDs in Task 4).

Create `AGENTS.md` with these sections:
- project one-liner and the two pages;
- read order (`PRODUCT.md` → `DESIGN.md` → `docs/CONTENT.md` → `docs/DECISIONS.md` → spec);
- commands (`dev`, `test`, `check`, `check:mocks`, `release:check`);
- content policy (real vs mock, `data-mock`, release gate);
- definition of done (M1 dev-complete vs M2 publishable);
- file map and official facts;
- never-do list (wrong phone, fake proof, unauthorized quotes, marquee, external requests).

Create `docs/CONTENT.md` with a status legend (`real`, `mock`, `falta`), a table of the real facts, the two glass-page mocks, and the missing client assets from spec section 13.4.

Create `docs/DECISIONS.md` with ADR-001 to ADR-008 exactly as listed in spec section 19.3.

Modify `package.json` to add the three scripts above. Extend `tests/package.test.js` with assertions that `pkg.scripts.check`, `pkg.scripts["check:mocks"]` and `pkg.scripts["release:check"]` exist and mention `scripts/check-mocks.js`.

- [ ] **Step 6: Run the suite and the audit**

Run: `npm test && npm run check:mocks`
Expected: all tests pass; the audit reports `0` mocks found and `0` missing.

- [ ] **Step 7: Commit**

```bash
git add content/mocks.json scripts/check-mocks.js tests/check-mocks.test.js AGENTS.md docs/CONTENT.md docs/DECISIONS.md package.json tests/package.test.js
git -c user.name='Kauã Vitorino' -c user.email='144449721+V1torin0r@users.noreply.github.com' commit -m "chore: add mock-content audit harness"
```

---

### Task 2: Context-Aware WhatsApp Messages and Compact Ficha

**Files:**
- Modify: `assets/js/contact.js`
- Modify: `assets/js/main.js`
- Modify: `tests/contact.test.js`
- Modify: `tests/main.test.js`

**Interfaces:**
- `composeHomeMessage(model: string, problem: string): string`
- `composeGlassMessage(model: string): string`
- `buildWhatsAppUrl(message?: string): string` and `buildPhoneUrl(): string` unchanged.
- `main.js` re-exports `composeHomeMessage` as `composeMessage` so existing callers and tests keep working.
- `initTicket()` detects `ticket.dataset.variant === "glass"`; the glass ficha may omit `#os-problem`.

Exact strings:

```js
// home
`Olá! Vim pelo site da TechCell. Modelo: ${model.trim() || "___"}. Problema: ${problem.trim() || "___"}. Posso mandar uma foto.`

// glass
`Olá! Vim pelo site da TechCell. Meu vidro trincou, mas a tela funciona. Modelo: ${model.trim() || "___"}. Posso mandar uma foto?`
```

- [ ] **Step 1: Write the failing message tests**

Add to `tests/contact.test.js`:

```js
import { buildWhatsAppUrl, buildPhoneUrl, composeHomeMessage, composeGlassMessage } from "../assets/js/contact.js";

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
```

Add `composeGlassMessage` to the top-level import in `tests/main.test.js`:

```js
import { buildWhatsAppUrl, composeGlassMessage } from "../assets/js/contact.js";
```

Add a glass fixture and two tests to `tests/main.test.js`:

```js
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
```

Also update `makeEl` to include `dataset: {}` and replace its single-purpose `classList` with a Set-backed stub:

```js
classList: {
  set: new Set(),
  add(name) { this.set.add(name); },
  remove(name) { this.set.delete(name); },
  contains(name) { return this.set.has(name); },
},
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test tests/contact.test.js tests/main.test.js`
Expected: FAIL because `composeGlassMessage` is not exported and `initTicket` requires `#os-problem`.

- [ ] **Step 3: Implement the message builders and variant-aware ficha**

In `assets/js/contact.js`, add `composeHomeMessage` and `composeGlassMessage`. In `assets/js/main.js`, import them, export `composeMessage = composeHomeMessage`, and change `initTicket()`:

```js
const ticket = document.querySelector(".os-ticket");
const model = document.querySelector("#os-model");
const problem = document.querySelector("#os-problem");
const isGlass = ticket?.dataset?.variant === "glass";
if (!ticket || !model || (!isGlass && !problem)) return;

const compose = (modelValue, problemValue) =>
  isGlass ? composeGlassMessage(modelValue) : composeHomeMessage(modelValue, problemValue);

const isFilled = () =>
  isGlass ? Boolean(model.value.trim()) : Boolean(model.value.trim() || problem.value.trim());
```

Use `compose()` in `refresh()`, use `isFilled()` for the guard and the ready state, set the glass status message to `"Preencha o modelo na ficha acima para enviar."`, and set `liveText` to `"Ficha pronta"` / `"Aguardando"` on the glass variant. Keep the home behavior unchanged.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `node --test tests/contact.test.js tests/main.test.js`
Expected: PASS, including all existing home tests.

- [ ] **Step 5: Run the full suite**

Run: `npm test`
Expected: all tests pass.

- [ ] **Step 6: Commit**

```bash
git add assets/js/contact.js assets/js/main.js tests/contact.test.js tests/main.test.js
git -c user.name='Kauã Vitorino' -c user.email='144449721+V1torin0r@users.noreply.github.com' commit -m "feat: compose glass-page WhatsApp messages"
```

---

### Task 3: Home as Brand Storefront

**Files:**
- Modify: `index.html`
- Modify: `assets/css/styles.css`
- Modify: `tests/page.test.js`
- Modify: `tests/css.test.js`
- Modify: `tests/main.test.js` only if a selector changes (keep `.os-ticket`, `#os-model`, `#os-problem`, `#os-error`, `#os-preview`, `#cta-status`, `.mobile-cta`, `.nav-toggle`, `.site-nav`).

**Interfaces:**
- Home sections and anchors: `#inicio`, `#vidro`, `#servicos`, `#como-funciona`, `#confianca`, `#prova`, `#produtos`, `#contato`.
- Header nav: `Início`, `Serviços`, `Troca de vidro` → `troca-de-vidro.html`, `Prova`, `Contato`.
- Hero keeps the `.os-ticket` ficha with `#os-model`, `#os-problem`, `#os-error`, `#os-preview`, `#os-preview-text`, `#cta-status`, the lime submit with `data-wa-ticket`, and `.os-call`.
- New `.glass-highlight` section with the Barcarena claim and a link to `troca-de-vidro.html`.
- New `.process-list` with four steps.
- Remove `.ticker`, `.ticker-window`, `.ticker-track`, `@keyframes board-ticker` and the infinite animation.
- Keep the six service rows, proof ledger, accessories and contact blocks.
- Display token becomes `--size-display: clamp(2.25rem, 8vw, 4.5rem)`.

- [ ] **Step 1: Write the failing home tests**

Rewrite the structural assertions in `tests/page.test.js` to match the new home. Keep the factual, service, CTA, proof and no-JS tests. Add:

```js
test("the home links to the glass page and states the Barcarena claim", () => {
  assert.match(html, /href="troca-de-vidro\.html"/);
  assert.match(html, /A única assistência de Barcarena que troca só o vidro/);
});

test("the home carries the new section map", () => {
  for (const id of ["inicio", "vidro", "servicos", "como-funciona", "confianca", "prova", "produtos", "contato"]) {
    assert.ok(html.includes(`id="${id}"`), `missing: ${id}`);
  }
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
```

Add to `tests/css.test.js`:

```js
test("display uses the brand scale", () => {
  assert.ok(css.includes("--size-display: clamp(2.25rem, 8vw, 4.5rem)"));
});

test("the measure rail replaces the marquee", () => {
  assert.match(css, /\.measure-rail\s*\{/);
  assert.doesNotMatch(css, /board-ticker/);
  assert.doesNotMatch(css, /animation:[^;]*infinite/);
});

test("the glass highlight and process belong to the home system", () => {
  assert.match(css, /\.glass-highlight\s*\{/);
  assert.match(css, /\.process-list\s*\{/);
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test tests/page.test.js tests/css.test.js`
Expected: FAIL on the new selectors, the new claim, the process copy and the display token.

- [ ] **Step 3: Restructure `index.html`**

Build the new home in the order from spec section 11.1: header, measure rail, hero (copy + ficha + glass visual), glass highlight, six frentes, four-step process, why TechCell, proof ledger, accessories, contact, footer, `#cta-status`, sticky bar. Keep the exact real facts and service descriptions. The header, ficha and footer must remain compatible with the existing `main.js` selectors.

- [ ] **Step 4: Rebuild the home CSS**

Keep the token block and the existing `.os-ticket`, `.senha-board`, `.proof-ledger`, `.products`, `.contact`, `.mobile-cta` styles. Add `.measure-rail`, `.glass-highlight`, `.hero-glass`, `.process-list`, `.process-step`. Remove the ticker rules and keyframes. Move all motion into the existing `@media (prefers-reduced-motion: no-preference)` block. Keep the mobile-first 360px floor, 44px targets, ink/lime focus split, and the sticky-bar bottom padding.

- [ ] **Step 5: Run the tests to verify they pass**

Run: `node --test tests/page.test.js tests/css.test.js tests/main.test.js`
Expected: PASS.

- [ ] **Step 6: Run the full suite and check the home visually**

Run: `npm test`
Expected: all tests pass.

Run: `npm run dev`, open `http://localhost:8000` at 360×720 and 1440×900.
Expected: no horizontal scroll; the ficha is visible in the first viewport; the six frentes, process, proof and contact are readable; the sticky bar does not cover the ficha.

- [ ] **Step 7: Commit**

```bash
git add index.html assets/css/styles.css tests/page.test.js tests/css.test.js
git -c user.name='Kauã Vitorino' -c user.email='144449721+V1torin0r@users.noreply.github.com' commit -m "feat: rebuild home as brand storefront"
```

---

### Task 4: Glass-Only Repair Page

**Files:**
- Create: `troca-de-vidro.html`
- Modify: `assets/css/styles.css`
- Create: `tests/glass-page.test.js`
- Modify: `tests/css.test.js`
- Modify: `content/mocks.json`
- Modify: `tests/dev-server.test.js`

**Interfaces:**
- Page body class: `glass-page`.
- Header and footer match the home; nav links back to `index.html` and `index.html#servicos`.
- Compact ficha: `<div class="os-ticket" data-variant="glass" role="region" aria-labelledby="os-ticket-title">` with `#os-model`, `#os-error`, `#os-preview`, `#os-preview-text`, `#cta-status`; no `#os-problem`.
- Glass handshake constant for static links: `composeGlassMessage("")` = `"Olá! Vim pelo site da TechCell. Meu vidro trincou, mas a tela funciona. Modelo: ___. Posso mandar uma foto?"`.
- Two mock figures: `data-mock="glass-before-after-01"` and `data-mock="glass-before-after-02"`.

- [ ] **Step 1: Write the failing glass-page tests**

```js
// tests/glass-page.test.js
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
```

Add to `tests/dev-server.test.js`:

```js
test("serves the glass page", async () => {
  const response = await get("/troca-de-vidro.html");
  assert.equal(response.status, 200);
  assert.match(response.body, /Troca de vidro em Barcarena/);
});
```

Add to `tests/css.test.js`:

```js
test("the glass page has its own paper surface and comparator", () => {
  assert.match(css, /\.glass-page\s*\{/);
  assert.match(css, /\.comparator\s*\{/);
  assert.match(css, /\.comparator-column\s*\{/);
});

test("the mock badge is visible and does not rely on color alone", () => {
  assert.match(css, /\.mock-badge\s*\{/);
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test tests/glass-page.test.js tests/dev-server.test.js tests/css.test.js`
Expected: FAIL because the page and styles do not exist.

- [ ] **Step 3: Build `troca-de-vidro.html`**

Build the page in the order from spec section 11.2: header, hero (H1 + display + lead + compact ficha + glass visual), comparator, when it is worth it, five-step process, what you keep, security/professionalism, before/after mock gallery, six-question FAQ, final CTA, footer, `#cta-status`, sticky bar. Use the exact claim, the honest contrapoint about a damaged module, and the confirmed facts. Give the model field `maxlength="120"` and `aria-describedby="os-error"`, with the glass-specific error text "Informe o modelo do celular para abrir a ficha." Add `data-mock` and a visible `.mock-badge` to both gallery figures.

- [ ] **Step 4: Add the glass-page CSS**

Add `.glass-page` paper surface, `.comparator` grid, `.comparator-column`, `.comparator-row`, `.preservation-list`, `.security-list`, `.before-after-grid`, `.mock-badge`, `.faq` and `.glass-cta` styles. Reuse the shared header, footer, buttons and ficha. Keep the mobile-first 360px floor, 44px targets and the reduced-motion block.

- [ ] **Step 5: Add the manifest entries**

Add both mock IDs to `content/mocks.json`:

```json
{
  "id": "glass-before-after-01",
  "page": "troca-de-vidro.html",
  "type": "image",
  "note": "Substituir por foto real autorizada antes do M2."
}
```

Repeat for `glass-before-after-02`.

- [ ] **Step 6: Run the tests to verify they pass**

Run: `node --test tests/glass-page.test.js tests/dev-server.test.js tests/css.test.js`
Expected: PASS.

- [ ] **Step 7: Run the full suite and check the page visually**

Run: `npm test`
Expected: all tests pass.

Run: `npm run dev`, open `http://localhost:8000/troca-de-vidro.html` at 360×720 and 1440×900.
Expected: no horizontal scroll; the comparator stacks on mobile; the compact ficha works; the FAQ opens; the sticky bar does not cover the ficha.

- [ ] **Step 8: Commit**

```bash
git add troca-de-vidro.html assets/css/styles.css tests/glass-page.test.js tests/dev-server.test.js tests/css.test.js content/mocks.json
git -c user.name='Kauã Vitorino' -c user.email='144449721+V1torin0r@users.noreply.github.com' commit -m "feat: add glass-only repair page"
```

---

### Task 5: Glass Motion and Measurement Rail

**Files:**
- Create: `assets/js/glass.js`
- Modify: `assets/js/main.js`
- Modify: `assets/css/styles.css`
- Create: `tests/motion.test.js`
- Modify: `tests/main.test.js`
- Modify: `tests/css.test.js`

**Interfaces:**
- `initMeasureRail()` in `main.js`: finds `.measure-rail`; on scroll/resize writes `--measure-progress` (`0`–`1`, three decimals) to its `style`. It also keeps updating `.senha-board`'s `--line-progress` when that element exists.
- `initGlassPane()` in `glass.js`: finds `.glass-pane`; adds `is-intact` immediately when `IntersectionObserver` is unavailable, otherwise when the pane intersects. No animation in JS; CSS owns the transition.
- `glass.js` starts on `DOMContentLoaded` or immediately if the document is ready.

- [ ] **Step 1: Write the failing motion tests**

```js
// tests/motion.test.js
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../assets/css/styles.css", import.meta.url), "utf8");
const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const glass = readFileSync(new URL("../troca-de-vidro.html", import.meta.url), "utf8");

test("no infinite marquee remains", () => {
  assert.ok(!home.includes("ticker-track"));
  assert.ok(!glass.includes("ticker-track"));
  assert.doesNotMatch(css, /board-ticker/);
  assert.doesNotMatch(css, /animation:[^;]*infinite/);
});

test("glass motion is gated on no-preference", () => {
  const media = css.match(/@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{([\s\S]*?)\n\}/);
  assert.ok(media, "missing reduced-motion opt-in block");
  assert.match(media[1], /\.glass-crack[^}]*transition/);
  assert.ok(!/\.glass-crack[^}]*transition/.test(css.replace(media[0], "")), "glass motion leaks outside opt-in");
});

test("the glass pane is intact by default for reduced motion", () => {
  assert.match(css, /\.glass-pane\s+\.glass-crack\s*\{[^}]*stroke-dashoffset:\s*0/);
});
```

Add to `tests/main.test.js`:

```js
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
```

Add a glass-pane test:

```js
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
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test tests/motion.test.js tests/main.test.js`
Expected: FAIL because `glass.js` does not exist, `initMeasureRail` is missing, and the CSS still has the marquee.

- [ ] **Step 3: Implement the rail and the glass entrance**

In `main.js`, replace `initServiceRail()` with `initMeasureRail()` and call it from `start()`. Keep the scroll/resize/requestAnimationFrame pattern, but write `--measure-progress` to `.measure-rail` and `--line-progress` to `.senha-board`.

In `glass.js`, export `initGlassPane()` and start it on DOM ready. Use `window.IntersectionObserver` when available and a static fallback otherwise.

- [ ] **Step 4: Wire the CSS**

Remove the ticker rules and keyframes. Add `.measure-rail` with a lime fill driven by `--measure-progress`. Add `.glass-pane` and `.glass-crack` base styles; put the crack transition inside the existing `@media (prefers-reduced-motion: no-preference)` block. The default state is intact (`stroke-dashoffset: 0`); the `.is-intact` state completes the reveal.

- [ ] **Step 5: Run the tests to verify they pass**

Run: `node --test tests/motion.test.js tests/main.test.js tests/css.test.js`
Expected: PASS.

- [ ] **Step 6: Run the full suite**

Run: `npm test`
Expected: all tests pass.

- [ ] **Step 7: Commit**

```bash
git add assets/js/glass.js assets/js/main.js assets/css/styles.css tests/motion.test.js tests/main.test.js tests/css.test.js
git -c user.name='Kauã Vitorino' -c user.email='144449721+V1torin0r@users.noreply.github.com' commit -m "feat: add glass motion and measurement rail"
```

---

### Task 6: SEO, Metadata and Internal Links

**Files:**
- Modify: `index.html`
- Modify: `troca-de-vidro.html`
- Create: `tests/seo.test.js`
- Modify: `tests/page.test.js` and `tests/glass-page.test.js` only where titles/metas changed.

**Interfaces:**
- Home `title`: `Assistência de Celular em Barcarena | TechCell`.
- Glass `title`: `Troca de Vidro de Celular em Barcarena | TechCell`.
- Home JSON-LD: `ElectronicsStore` with the real address, phone, hours, `areaServed` and Instagram `sameAs`; no `url` until the domain exists.
- Glass JSON-LD: one `Service` and one `FAQPage`; no `AggregateRating`, no `offers` price, no `url`.
- Both pages: `og:title`, `og:description`, `og:type`, `og:locale` (`pt_BR`), `og:site_name` (`TechCell`), `og:image` (logo).
- Internal links: home contains `href="troca-de-vidro.html"`; glass contains `href="index.html"`.

- [ ] **Step 1: Write the failing SEO tests**

```js
// tests/seo.test.js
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
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test tests/seo.test.js`
Expected: FAIL because the glass JSON-LD and the Open Graph fields are missing.

- [ ] **Step 3: Add the metadata and structured data**

Update the home head with the Open Graph fields and the `ElectronicsStore` JSON-LD. Add the glass head with the title, meta description, Open Graph fields, `Service` JSON-LD and `FAQPage` JSON-LD. The glass meta description must include "A única assistência de Barcarena que troca só o vidro". Use the exact FAQ questions and answers from spec section 11.2: glass-only indication, price (depends, free quote), time (informed in the quote), Android/iPhone, guarantee (exists, no term), damaged module (screen replacement is the solution and TechCell does it). Do not add `url`, `canonical`, ratings or prices.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `node --test tests/seo.test.js tests/page.test.js tests/glass-page.test.js`
Expected: PASS.

- [ ] **Step 5: Run the full suite**

Run: `npm test`
Expected: all tests pass.

- [ ] **Step 6: Commit**

```bash
git add index.html troca-de-vidro.html tests/seo.test.js tests/page.test.js tests/glass-page.test.js
git -c user.name='Kauã Vitorino' -c user.email='144449721+V1torin0r@users.noreply.github.com' commit -m "feat: add SEO metadata for both pages"
```

---

### Task 7: Product, Design and Harness Documentation

**Files:**
- Modify: `PRODUCT.md`
- Modify: `DESIGN.md`
- Modify: `.impeccable/design.json`
- Modify: `.impeccable/surfaces/index-html.md`
- Create: `.impeccable/surfaces/troca-de-vidro-html.md`
- Modify: `docs/CONTENT.md`
- Modify: `docs/DECISIONS.md`
- Modify: `README.md`
- Modify: `AGENTS.md`
- Create: `tests/docs.test.js`

**Interfaces:** no runtime interfaces; these files are the contract for future agents and the client.

- [ ] **Step 1: Write the failing docs tests**

```js
// tests/docs.test.js
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("PRODUCT.md records the glass differentiator and the mock policy", () => {
  const product = read("PRODUCT.md");
  assert.match(product, /troca só do vidro/i);
  assert.match(product, /Barcarena/);
  assert.match(product, /mock/i);
});

test("DESIGN.md records the Ateliê de precisão direction and the glass page", () => {
  const design = read("DESIGN.md");
  assert.match(design, /Ateliê de precisão/);
  assert.match(design, /troca-de-vidro/);
});

test("CONTENT.md lists the two mock IDs and the missing real assets", () => {
  const content = read("docs/CONTENT.md");
  assert.match(content, /glass-before-after-01/);
  assert.match(content, /glass-before-after-02/);
  assert.match(content, /Foto real/i);
});

test("AGENTS.md names the release gate", () => {
  assert.match(read("AGENTS.md"), /npm run release:check/);
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test tests/docs.test.js`
Expected: FAIL because the docs do not mention all the new contracts.

- [ ] **Step 3: Update the product, design and harness docs**

- `PRODUCT.md`: add the two-page scope, the glass-only differentiator scoped to Barcarena, the mock policy, the no-analytics/cookies rule, and the open proof items. Keep every real fact unchanged.
- `DESIGN.md`: replace the "Painel de senhas vivo" overview with "Ateliê de precisão"; document the ink bench home, the paper glass dossier, the new display token, the measure rail, the glass-pane motion, the comparator, the FAQ and the mock badge. Remove the marquee from the components.
- `.impeccable/design.json`: update tokens/components that changed (display size, measure rail, glass page surfaces, comparator).
- `.impeccable/surfaces/index-html.md`: rewrite the direction contract for the new home.
- `.impeccable/surfaces/troca-de-vidro-html.md`: create the surface contract for the glass page (scope, audience, thesis, first viewport, story, constraints).
- `docs/CONTENT.md`: fill the real/mock/missing table for both pages; list the two mock IDs and the client assets still missing.
- `docs/DECISIONS.md`: record ADR-001 to ADR-008 and the 2026-12-06 decisions (Barcarena claim, M1/M2, glass message, testimonials out of v1).
- `README.md`: add `troca-de-vidro.html`, the new scripts, the content policy, and the updated publish checklist.
- `AGENTS.md`: confirm the commands, definition of done and file map match the built site.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `node --test tests/docs.test.js`
Expected: PASS.

- [ ] **Step 5: Run the full suite**

Run: `npm test`
Expected: all tests pass.

- [ ] **Step 6: Commit**

```bash
git add PRODUCT.md DESIGN.md .impeccable/design.json .impeccable/surfaces/index-html.md .impeccable/surfaces/troca-de-vidro-html.md docs/CONTENT.md docs/DECISIONS.md README.md AGENTS.md tests/docs.test.js
git -c user.name='Kauã Vitorino' -c user.email='144449721+V1torin0r@users.noreply.github.com' commit -m "docs: document brand site system and content inventory"
```

---

### Task 8: Verification Gate (M1)

**Files:** none unless a defect is found. If a defect requires code, stop, add a new task with its own test, fix it, and re-run this gate.

- [ ] **Step 1: Run the full suite**

Run: `npm test`
Expected: all tests pass, `fail 0`.

- [ ] **Step 2: Run the development check**

Run: `npm run check`
Expected: tests pass and the mock audit reports the two glass-page mocks without failing.

- [ ] **Step 3: Run the release gate and confirm it blocks M1**

Run: `npm run release:check`
Expected: exit code `1`; the report lists exactly `glass-before-after-01` and `glass-before-after-02` and no other mock ID. This is the M1 acceptance condition, not a failure.

- [ ] **Step 4: Check both pages at three widths**

Run: `npm run dev`, open `http://localhost:8000` and `http://localhost:8000/troca-de-vidro.html` at 360×720, 768×900 and 1440×900.
Expected: no horizontal scroll; the header, ficha, comparator, FAQ, proof and footer are readable; the sticky bar never covers the ficha or the footer; every tap target is at least 44px.

- [ ] **Step 5: Check keyboard and focus**

Tab through both pages.
Expected: the skip link appears first; focus rings are ink on paper and lime on ink; the menu toggle, nav, ficha, FAQ and CTAs are reachable and operable; Escape closes the menu.

- [ ] **Step 6: Check reduced motion**

Emulate `prefers-reduced-motion: reduce` and reload both pages.
Expected: the glass pane is intact immediately; the measure rail shows a static state; no reveal hides content; scrolling is not smooth.

- [ ] **Step 7: Check with JavaScript disabled**

Disable JavaScript and reload both pages at 360px.
Expected: the nav is visible, the menu toggle is hidden, the ficha fields hide and the static WhatsApp links work, the FAQ still opens, and both pages remain legible.

- [ ] **Step 8: Check external requests and the mechanical detector**

Confirm there are no requests to external hosts (no webfont, CDN, analytics or remote image). Run the Impeccable detector if available:
`.opencode/skills/impeccable/scripts/impeccable detect index.html troca-de-vidro.html assets/css/styles.css assets/js/main.js assets/js/glass.js --json`
Expected: no findings; in particular no marquee warning.

- [ ] **Step 9: Capture the review screenshots**

Capture both pages at 360×720, 768×900 and 1440×900 into `.impeccable/review/` (ignored by git).
Expected: screenshots show the first viewport with the claim, the ficha and the primary action; the glass page shows the comparator and the FAQ.

- [ ] **Step 10: Record the M1 result**

Write a short note in the task completion message: tests, `check`, `release:check` output, widths checked, reduced motion, no-JS and detector result. If all pass, M1 is complete. Do not publish; M2 waits for real content, domain and Google Business Profile.

---

## Self-Review

- **Spec coverage:** the two-page architecture, direction A, section map, mock policy, message layer, motion, SEO, a11y, performance, privacy and harness each have a task. The client-owned items remain open by design.
- **Step scan:** every step names a command or an observable result. The only non-code task, Task 7, is pinned by `tests/docs.test.js`.
- **Type consistency:** `composeHomeMessage`, `composeGlassMessage`, `auditMocks`, `initMeasureRail` and `initGlassPane` are named the same wherever they appear. The home keeps `composeMessage` as an alias.
- **Review Focus:** each of the five risks has a named test: mock leakage (Tasks 1/4/8), empty CTA (Task 2/4), 360px/sticky (Tasks 3/4/8), reduced motion/no-JS (Task 5/8), exclusivity drift (Tasks 3/4/6).
- **Proportion:** the plan names decisions, signatures and assertions; it does not transcribe the full HTML or CSS. The implementer owns the layout and the copy within the fixed facts.
