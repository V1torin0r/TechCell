# TechCell Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page static landing page for TechCell (assistência técnica de celulares em Barcarena/PA) that is found in local search, conveys trust in the first seconds, and sends visitors to WhatsApp with the least friction.

**Architecture:** Static site — one `index.html`, one stylesheet, one small ES-module script. No framework, no build step, no runtime dependencies. Content is static markup; the only logic is two contact-link builders (unit-tested) and a progressive-enhancement nav/reveal toggle. Tests use Node's built-in `node:test` runner and assert on file content and pure functions, so they run with zero installs.

**Tech Stack:** HTML5, CSS3 (custom properties, mobile-first, CSS Grid/Flexbox), vanilla ES modules, `node --test` for tests, Git for commits.

**Spec:** `docs/superpowers/specs/2026-11-22-techcell-landing-page-design.md`

## Global Constraints

- Static HTML/CSS/JS only; **no** frameworks, bundlers, CDNs, or npm dependencies at runtime.
- Exact palette, derived from `Logo_TechCell.png` (sampled): `--color-green: #75DD02`, `--color-ink: #0C1014`, `--color-white: #FFFFFF`, `--color-gray: #666666`, `--color-gray-light: #D9D9D9`.
- `#0D4715` is **discarded** — do not use it.
- Do not use `--color-green` as text on `--color-white` (fails WCAG AA). Green is a background or graphic only; text on green is `--color-ink`.
- Language: `pt-BR`. All copy in Portuguese.
- Factual values that must appear verbatim (never invent or change):
  - Address: `R. Olímpio Rodrigues, 943 - Barcarena, PA - CEP 68445-000`
  - Hours: `Segunda a sábado, 8h às 18h`
  - **Single official phone/WhatsApp: `(91) 99345-5018`** → `https://wa.me/5591993455018` and `tel:+5591993455018`. The `(91) 98524-2860` in the logo art is not an attendance number and gets no clickable button.
  - Instagram: `https://www.instagram.com/techcell_ofc1/`
- Trust facts that must appear (all real): `Garantia no serviço` (no term), `Orçamento e diagnóstico gratuitos`, `Dinheiro, Pix e cartões de débito e crédito`, `Mais de 3 anos no mercado`, `clientes fiéis`.
- Depoimentos: the client explicitly authorized writing them, but they are **illustrative placeholders**. Every testimonial block must carry a `<!-- PLACEHOLDER: ... -->` HTML comment and the README must say to replace them with real quotes before publishing. Never present them as verified reviews.
- No Google Business Profile exists yet: no map embed, no Google reviews. Only an address link to Google Maps search.
- Services are all six categories, all real: Tela e estética; Energia e carregamento; Áudio, câmera e sensores; Placa-mãe; Software; Complementares e preventivos. Plus sale of accessories.
- Local SEO must include JSON-LD structured data (`@type: AutoRepair`, name, address, telephone, openingHours) and a keywords meta; added to Task 7 after the final review caught the gap.
- Use `Logo_TechCell-removebg-preview.png` (transparent) for header/footer; keep `Logo_TechCell.png` as the original. Favicon is a crop of the transparent logo.
- `git init` and frequent commits are part of the workflow (the folder is not yet a repo — my call, confirm at review).

## Review Focus

1. **Wrong contact number.** The partner caught this exact mistake during brainstorming. Expected: both contact links use the single official number. → `page.test.js` (Task 3).
2. **Green used as text on white.** `#75DD02` on white is ~1.7:1 and fails AA. Expected: green only as background; text on green is ink. → `contrast.test.js` + `css.test.js` (Task 4).
3. **Desktop-only layout.** Primary audience arrives from WhatsApp/social on phones. Expected: mobile-first CSS at 360px. → `css.test.js` (Task 5) + manual check (Task 5).
4. **Factual drift in copy.** Address, hours, trust facts and the six categories must match reality. Expected: exact strings present. → `page.test.js` (Task 3).
5. **Local SEO not achieved / fake social proof published.** Expected: correct `lang`, `<title>`, meta description, and testimonials visibly marked as placeholders. → `page.test.js` (Tasks 3 and 7).

---

## File Structure

```
Techcell/
├── index.html                     # the whole page
├── assets/
│   ├── css/styles.css             # all styles, mobile-first
│   ├── js/
│   │   ├── contact.js             # buildWhatsAppUrl / buildPhoneUrl (pure, tested)
│   │   └── main.js                # nav toggle + reveal (progressive enhancement)
│   └── img/
│       ├── logo-techcell.png      # copy of Logo_TechCell-removebg-preview.png
│       ├── logo-original.png      # copy of Logo_TechCell.png
│       └── favicon.png            # crop of the transparent logo
├── tests/
│   ├── contact.test.js
│   ├── page.test.js
│   ├── contrast.test.js
│   ├── css.test.js
│   └── main.test.js
├── package.json                   # {"type":"module", "test":"node --test tests/"}
└── docs/superpowers/…             # spec + this plan
```

---

### Task 1: Scaffold and first failing test

**Files:** Create `package.json`; create `assets/img/logo-techcell.png`, `assets/img/logo-original.png`, `assets/img/favicon.png`; create `tests/contact.test.js`.
**Interfaces:** Consumes nothing. Produces the test harness and `buildWhatsAppUrl` / `buildPhoneUrl` imports (defined in Task 2).

- [ ] **Step 1: Write the failing test** — `tests/contact.test.js`:

```js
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
```

- [ ] **Step 2:** Run `npm test` → FAIL: module `contact.js` not found.
- [ ] **Step 3:** Create `package.json`: `{"name":"techcell-landing","private":true,"type":"module","scripts":{"test":"node --test tests/"}}`.
- [ ] **Step 4:** Copy `Logo_TechCell-removebg-preview.png` → `assets/img/logo-techcell.png`, `Logo_TechCell.png` → `assets/img/logo-original.png`; create `favicon.png` by cropping the transparent logo to its central wordmark region (PowerShell `System.Drawing` is fine).
- [ ] **Step 5:** `git init` and commit: `chore: scaffold landing page with contact-link test`.

---

### Task 2: Contact link builders

**Files:** Create `assets/js/contact.js`.
**Interfaces:** Consumes nothing. Produces `buildWhatsAppUrl(message?: string): string` and `buildPhoneUrl(): string`.

- [ ] **Step 1:** Run `npm test` → FAIL: `contact.js` missing.
- [ ] **Step 2:** Implement `assets/js/contact.js`. Constants: `WHATSAPP_NUMBER = "5591993455018"`, `PHONE_NUMBER = "+5591993455018"`. `buildWhatsAppUrl` omits `?text=` when `message` is `undefined`/`""`, otherwise uses `encodeURIComponent(message)`.
- [ ] **Step 3:** Run `npm test` → PASS (3/3).
- [ ] **Step 4:** Commit `feat: add tested contact link builders`.

---

### Task 3: Page content and structure

**Files:** Create `index.html`, `tests/page.test.js`.
**Interfaces:** Consumes the contact builders' exact hrefs (Task 2). Produces section ids `#inicio`, `#servicos`, `#produtos`, `#confianca`, `#depoimentos`, `#contato`.

- [ ] **Step 1: Write the failing test** — `tests/page.test.js`:

```js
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
```

- [ ] **Step 2:** Run `npm test` → FAIL: `index.html` missing.
- [ ] **Step 3:** Write `index.html`. Sections in order: `<header>` (transparent logo, nav, WhatsApp button), `#inicio` (headline "Assistência de celular em Barcarena", subhead "Resolvemos sem enrolação, com preço justo.", CTA), `#confianca` (trust facts band), `#servicos` (six categories with items from the reference list), `#produtos` (accessories), `#depoimentos` (3 short illustrative testimonials, each preceded by a `<!-- PLACEHOLDER: depoimento ilustrativo — substituir por fala real antes de publicar -->` comment), `#contato` (address, hours, both CTAs to the single official number, Google Maps search link, Instagram link), `<footer>`.
  `<head>`: `lang="pt-BR"`, exact `<title>` above, meta description with "Barcarena", `viewport`, `og:title`, `og:description`, favicon, stylesheet. `<body>` ends with `<script type="module" src="assets/js/main.js">`.
- [ ] **Step 4:** Run `npm test` → PASS (all contact + page tests).
- [ ] **Step 5:** Commit `feat: add landing page content with verified facts`.

---

### Task 4: Brand tokens and contrast

**Files:** Create `assets/css/styles.css`, `tests/contrast.test.js`, `tests/css.test.js`.
**Interfaces:** Consumes nothing. Produces the five palette custom properties on `:root`.

- [ ] **Step 1: Write the failing contrast test** — `tests/contrast.test.js`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";

const palette = { green: "#75DD02", ink: "#0C1014", white: "#FFFFFF", gray: "#666666" };

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test("ink on white passes AAA", () => assert.ok(contrast(palette.ink, palette.white) >= 7));
test("gray on white passes AA", () => assert.ok(contrast(palette.gray, palette.white) >= 4.5));
test("ink on green passes AA", () => assert.ok(contrast(palette.ink, palette.green) >= 4.5));
test("green on white fails AA", () => assert.ok(contrast(palette.green, palette.white) < 4.5));
```

- [ ] **Step 2: Write the failing CSS token test** — `tests/css.test.js`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../assets/css/styles.css", import.meta.url), "utf8");

test("palette tokens are declared", () => {
  for (const [name, value] of Object.entries({
    green: "#75DD02", ink: "#0C1014", white: "#FFFFFF", gray: "#666666", "gray-light": "#D9D9D9",
  })) assert.match(css, new RegExp(`--color-${name}:\\s*${value}`));
});

test("discarded color is not used", () => assert.ok(!css.includes("0D4715")));
test("styles are mobile-first", () => assert.match(css, /@media[^{]*max-width/));
```

- [ ] **Step 3:** Run `npm test` → FAIL: `styles.css` missing.
- [ ] **Step 4:** Implement `styles.css` with `:root` tokens, reset, base body, and a `@media (max-width: …)` block.
- [ ] **Step 5:** Run `npm test` → PASS.
- [ ] **Step 6:** Commit `feat: add brand palette tokens with WCAG contrast tests`.

---

### Task 5: Layout and components

**Files:** Modify `assets/css/styles.css`, `tests/css.test.js`.
**Interfaces:** Consumes the tokens (Task 4) and section ids (Task 3).

- [ ] **Step 1: Append the failing layout test** to `tests/css.test.js`:

```js
test("services render as a responsive grid", () => assert.match(css, /display:\s*grid/));
test("header is sticky", () => assert.match(css, /position:\s*sticky/));
test("CTA uses ink on green", () => {
  const cta = css.match(/\.btn-primary\s*{[^}]+}/);
  assert.ok(cta, "missing .btn-primary");
  assert.match(cta[0], /background:\s*var\(--color-green\)/);
  assert.match(cta[0], /color:\s*var\(--color-ink\)/);
});
```

- [ ] **Step 2:** Run `npm test` → FAIL: grid/sticky/`.btn-primary` not found.
- [ ] **Step 3:** Style header, hero, trust band, services grid, products, testimonials, contact, footer. Mobile-first; `min-width` media query promotes grid and header to horizontal. `.btn-primary` = `background: var(--color-green); color: var(--color-ink)`. Touch targets ≥ 44px; readable at 360px.
- [ ] **Step 4:** Run `npm test` → PASS.
- [ ] **Step 5: Manual visual check** — serve locally, confirm at 360px: no horizontal scroll, six categories readable, both CTAs tappable, address/hours visible, logo background transparent on dark sections.
- [ ] **Step 6:** Commit `feat: style responsive layout with ink-on-green CTAs`.

---

### Task 6: Progressive enhancement

**Files:** Create `assets/js/main.js`, `tests/main.test.js`.
**Interfaces:** Consumes static hrefs from Task 3. Produces `initNavToggle()` and `initReveal()`.

- [ ] **Step 1: Write the failing test** — `tests/main.test.js`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const js = readFileSync(new URL("../assets/js/main.js", import.meta.url), "utf8");

test("nav toggle guards against a missing element", () => assert.match(js, /if\s*\(!|querySelector/));
test("reveal uses IntersectionObserver", () => assert.match(js, /IntersectionObserver/));
```

- [ ] **Step 2:** Run `npm test` → FAIL: `main.js` missing.
- [ ] **Step 3:** Implement `assets/js/main.js`: export `initNavToggle()` (no-op when nav absent, toggles `.is-open`) and `initReveal()` (adds `.is-visible` via `IntersectionObserver`; fallback adds it to all targets immediately). Call both under a DOM-ready guard. Links stay real `<a href>`, so the page works without JS.
- [ ] **Step 4:** Run `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: add progressive nav and reveal enhancement`.

---

### Task 7: SEO, accessibility, and final verification

**Files:** Modify `index.html`, `assets/css/styles.css`; create `README.md`.
**Interfaces:** Consumes everything above.

- [ ] **Step 1: Append the failing SEO/a11y test** to `tests/page.test.js`:

```js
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
```

- [ ] **Step 2:** Run `npm test` → FAIL on new assertions.
- [ ] **Step 3:** Fix `index.html` (add og tags, alt on every img, visually-hidden skip link to `#servicos`) and CSS if contrast issues surface.
- [ ] **Step 4:** Run full `npm test` → PASS, all files.
- [ ] **Step 5: Write `README.md`** — what the page is; local preview needs a static server (ES modules don't run from `file://`); `npm test`; the exact contact/address/hours values; **deployment checklist**: (a) replace the illustrative testimonials with real quotes before publishing, (b) create the Google Meu Negócio profile with the exact NAP, (c) submit the URL to Google Search Console for "assistência de celular em Barcarena", (d) confirm both CTAs with (91) 99345-5018.
- [ ] **Step 6:** Commit `feat: add SEO meta, a11y skip link, and README`.

---

## Self-Review Notes

- **Spec coverage:** goals 1–5 map to Tasks 3 (facts/CTA), 4–5 (identity/layout), 7 (SEO). Non-goals respected (no cart, no hosting decision, no invented photos, no GBP embed). Anti-goals addressed via exact palette, verbatim facts, exact contact links, placeholder-marked testimonials.
- **Type consistency:** `buildWhatsAppUrl` / `buildPhoneUrl` names and outputs match across Tasks 1–3; section ids match across 3, 5, 7; palette tokens match across 4 and 5.
- **Review Focus coverage:** item 1→Task 3, 2→Task 4, 3→Task 5, 4→Task 3, 5→Tasks 3 and 7.
- **Proportion:** tests carry the exact spec values; implementation bodies are left to the implementer.
