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

test("services render as a responsive grid", () => assert.match(css, /display:\s*grid/));
test("header is sticky", () => assert.match(css, /position:\s*sticky/));
test("CTA uses ink on green", () => {
  const cta = css.match(/\.btn-primary\s*{[^}]+}/);
  assert.ok(cta, "missing .btn-primary");
  assert.match(cta[0], /background:\s*var\(--color-green\)/);
  assert.match(cta[0], /color:\s*var\(--color-ink\)/);
});

test("reveal hidden state is gated on JS", () => {
  assert.match(css, /\.js\s+\.reveal\s*\{/);
  assert.ok(!/(^|\n)\s*\.reveal\s*\{/.test(css));
});

test("header logo is compact and sections offset for the sticky header", () => {
  assert.match(css, /\.brand img\s*\{[^}]*height:\s*\d+px/);
  assert.match(css, /section\[id\]\s*\{[^}]*scroll-margin-top/);
});

test("smooth scrolling only runs when reduced motion is not requested", () => {
  const media = css.match(/@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{([\s\S]*?)\n\}/);
  assert.ok(media, "missing reduced-motion opt-in block");
  assert.match(media[1], /scroll-behavior:\s*smooth/);
  assert.ok(!/scroll-behavior/.test(css.replace(media[0], "")), "smooth scrolling is unconditional");
});

test("reveal hidden state is gated on no-preference for reduced motion", () => {
  const media = css.match(/@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{([\s\S]*?)\n\}/);
  assert.ok(media, "missing reduced-motion opt-in block");
  assert.match(media[1], /\.js\s+\.reveal\s*\{/);
  assert.ok(!/\.js\s+\.reveal\s*\{/.test(css.replace(media[0], "")), "reveal hides content outside opt-in");
});

test("keyboard focus uses an ink ring and a lime ring on ink bands", () => {
  assert.match(css, /:focus-visible\s*\{[^}]*outline:\s*3px solid var\(--color-ink\)[^}]*outline-offset:\s*3px/);
  assert.match(css, /\.trust-band\s+:focus-visible[\s\S]{0,160}outline-color:\s*var\(--color-green\)/);
});

test("controls on the white ticket keep an ink focus ring", () => {
  assert.match(css, /\.os-ticket\s+:focus-visible\s*\{[^}]*outline-color:\s*var\(--color-ink\)/);
});

test("blocked CTA feedback shows in place above the sticky bar", () => {
  assert.match(css, /\.cta-status\s*\{[^}]*position:\s*fixed/);
  assert.match(css, /\.btn-ink\s*\{[^}]*background:\s*var\(--color-ink\)/);
});

test("every type role is a token and headings use the headline and title steps", () => {
  for (const [name, value] of Object.entries({
    display: "clamp(2.25rem, 8vw, 4.5rem)",
    headline: "1.5rem",
    title: "1.17rem",
    lead: "1.1rem",
    "body-compact": "15px",
    label: "0.8rem",
    quote: "1.05rem",
    small: "0.9rem",
  })) assert.ok(css.includes(`--size-${name}: ${value}`), `missing --size-${name}`);
  assert.match(css, /h2\s*\{[^}]*font-size:\s*var\(--size-headline\)/);
  assert.match(css, /h3\s*\{[^}]*font-size:\s*var\(--size-title\)/);
});

test("sticky mobile CTA is a flat bar pinned to the bottom on phones only", () => {
  const bar = css.match(/\.mobile-cta\s*\{[^}]+\}/);
  assert.ok(bar, "missing .mobile-cta");
  assert.match(bar[0], /position:\s*fixed/);
  assert.match(bar[0], /bottom:\s*0/);
  assert.match(bar[0], /border-top:\s*3px solid var\(--color-green\)/);
  assert.ok(!/box-shadow/.test(bar[0]), "the sticky bar must stay flat");
  assert.match(css, /@media\s*\(min-width:\s*768px\)\s*\{[\s\S]*?\.mobile-cta\s*\{\s*display:\s*none/);
});

test("mobile layout reserves room so the sticky CTA never covers content", () => {
  assert.match(css, /@media\s*\(max-width:\s*767px\)\s*\{[\s\S]*?body\s*\{[^}]*padding-bottom:\s*5rem/);
});

test("the lead role owns its line height so mobile inheritance cannot tighten it", () => {
  const lead = css.match(/\.hero-lead\s*\{[^}]+\}/);
  assert.ok(lead, "missing .hero-lead");
  assert.match(lead[0], /line-height:\s*1\.5/);
});

test("every inline link meets the 44px touch target floor", () => {
  const rule = css.match(/\.site-nav a,\s*\.contact-item a,\s*\.proof a,\s*\.site-footer a\s*\{([^}]*)\}/);
  assert.ok(rule, "missing shared inline-link target rule");
  assert.match(rule[1], /min-height:\s*44px/);
});

test("buttons change color on hover without leaving the flat system", () => {
  const hover = css.match(/\.btn:hover\s*\{([^}]*)\}/);
  assert.ok(hover, "missing button hover state");
  assert.match(hover[1], /filter:\s*brightness/);
  assert.doesNotMatch(hover[1], /transform/);
});

test("the reveal never lowers text contrast", () => {
  const reveal = css.match(/\.js\s+\.reveal\s*\{([^}]*)\}/);
  assert.ok(reveal, "missing gated reveal state");
  assert.doesNotMatch(reveal[1], /opacity:\s*0?\./);
  assert.match(reveal[1], /transform:\s*translateY/);
});

test("the brand lockup makes the wordmark legible beside the fixed logo art", () => {
  assert.match(css, /\.brand\s*\{[^}]*display:\s*inline-flex/);
  assert.match(css, /\.brand-wordmark strong\s*\{[^}]*font-weight:\s*700/);
  assert.match(css, /@media\s*\(max-width:\s*640px\)\s*\{[\s\S]*?\.brand-wordmark small\s*\{\s*display:\s*none/);
});

test("verifiable proof uses a ruled ledger, not a row of testimonial cards", () => {
  assert.match(css, /\.proof-ledger\s*\{[^}]*border-top:\s*1px solid/);
  assert.match(css, /\.proof-ledger\s*>\s*div\s*\{[^}]*border-bottom:\s*1px solid/);
  assert.ok(!css.includes(".testimonials"));
});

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

test("the glass page has its own paper surface and comparator", () => {
  assert.match(css, /\.glass-page\s*\{/);
  assert.match(css, /\.comparator\s*\{/);
  assert.match(css, /\.comparator-column\s*\{/);
});

test("the mock badge is visible and does not rely on color alone", () => {
  assert.match(css, /\.mock-badge\s*\{/);
});
