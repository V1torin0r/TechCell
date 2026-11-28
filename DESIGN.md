---
name: TechCell
description: Assistência técnica de celulares em Barcarena/PA — página única, verde-lima sobre tinta.
colors:
  signal-lime: "#75DD02"
  workshop-ink: "#0C1014"
  paper-white: "#FFFFFF"
  graphite: "#666666"
  bench-line: "#D9D9D9"
  paper-tint: "#F7F8F5"
typography:
  display:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "clamp(2rem, 7vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 1.15
  lead:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.08em"
  small:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.5
  quote:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.5
  compactBody:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "6px"
  md: "10px"
  lg: "16px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.25rem"
  xl: "1.5rem"
  "2xl": "2rem"
  section: "3.5rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.workshop-ink}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.workshop-ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "44px"
  nav-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.workshop-ink}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
    height: "44px"
  service-card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.workshop-ink}"
    rounded: "{rounded.md}"
    padding: "20px"
  trust-item:
    backgroundColor: "{colors.workshop-ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.md}"
    padding: "18px"
  sticky-cta:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.workshop-ink}"
    padding: "8px 16px"
    height: "63px"
---

# Design System: TechCell

## Overview

**Creative North Star: "A Placa da Oficina" (The Workshop Sign)**

The page behaves like a shop sign seen from the sidewalk: one loud, legible color against a dark ground, everything readable at a glance, nothing there to be admired. Lime marks where to act and where a block begins; ink gives the sign its weight; white paper carries the facts. There is no texture, no glass, no gradient-as-decoration. The only gradient on the page is the placeholder graphic standing in for photography.

The system is **direct and contrastado**. Hierarchy comes from weight, scale, and blocks of color — not from shadows, borders on every side, or motion. Sections alternate between paper and ink so the eye resets between claims. Type is a single system family, deliberately: no webfont means no network dependency and no flash of unstyled text, which matters for a page loaded on a phone in a hurry.

The world is built for a visitor who is worried about a broken phone, not for a design audience. Trust is shown with facts (address, hours, guarantee, free diagnosis) laid out like a counter, not with atmosphere. The system is small on purpose: six colors, three radii, one shadow.

**Key Characteristics:**
- Lime as signal only — action and edge, never body text, never a decorative fill.
- Ink bands as structure; white paper between them.
- One type family, bold where it matters, 400 everywhere else.
- Flat by default; a single shadow on the hero block.
- Edges do the accent work: 3px header underline, 4px bars on cards and trust items.
- No photography, no invented imagery; the hero art is a marked placeholder.

## Colors

A two-tone system with two grays for quiet text and one off-white for section separation. The palette is a binding identity constraint from the client: the logo's lime, white, black, and gray were kept, and a dark green (#0D4715) was explicitly discarded.

### Primary

- **Lime de Sinalização** (`#75DD02`): the only accent. Fills primary buttons, the header underline, the top bar of service cards, the left bar of trust items, and the skip link. It also appears as a flat disc inside the placeholder hero graphic. It is never used as text on white and never as a large decorative field.

### Secondary

- **Preto de Oficina** (`#0C1014`): the structural dark. Background of the trust band and the footer, text on lime, secondary button fill, and the 2px border of the menu toggle. It is near-black rather than pure black, so it reads as painted metal instead of a void.

### Neutral

- **Branco Papel** (`#FFFFFF`): the page canvas and the fill of service cards and testimonial quotes.
- **Cinza Grafite** (`#666666`): supporting text — section subtitles, card body copy, hero lead, testimonial attribution.
- **Cinza de Bancada** (`#D9D9D9`): 1px hairlines on cards, quotes, and contact items; also the secondary text inside ink bands.
- **Papel Esverdeado** (`#F7F8F5`): the accessories band, a barely-green white that separates it from the sections above and below without a border.

### Named Rules

**The Lime Is a Signal Rule.** Lime is applied to ≤10% of any viewport. It marks an action, an edge, or a block boundary. If it is filling space for emphasis, it is wrong.

**The Ink Band Rule.** Dark surfaces carry facts, not narrative. Trust facts, the footer, and the contact CTA may sit on ink; paragraphs of explanation may not.

## Typography

**Display Font:** "Segoe UI" (with Roboto, Arial, sans-serif)
**Body Font:** "Segoe UI" (with Roboto, Arial, sans-serif)
**Label/Mono Font:** none — labels use the body stack in uppercase.

**Character:** A single system stack, no webfont. It renders as the platform's own UI face (Segoe UI on Windows, Roboto on Android), which makes the page feel native and load instantly. The personality is carried by weight and scale, not by the typeface.

### Hierarchy

- **Display** (700, `clamp(2rem, 7vw, 3.4rem)` via `--size-display`, 1.15): the hero `h1` only — the one place the page shouts.
- **Headline** (700, 1.5rem via `--size-headline`, 1.15): section `h2`. The size is authored, not inherited from the user agent.
- **Title** (700, 1.17rem via `--size-title`, 1.15): card and contact-item `h3` — a clear step below the headline.
- **Body** (400, 1rem via `--size-body`, 1.5): all prose. Drops to 15px (`--size-body-compact`) below 640px. Hero lead is 1.1rem and capped at 34rem.
- **Label** (700, 0.8rem via `--size-label`, 1.5, letter-spacing 0.08em, uppercase): the eyebrow above the `h1`, the only uppercase element on the page.
- **Quote** (400, 1.05rem via `--size-quote`, 1.5): testimonial copy, one step above body.
- **Small** (400, 0.9rem via `--size-small`, 1.5): testimonial attribution.

Every role is a custom property on `:root`; no text size on the page depends on a browser default. The single system stack and the 400/600/700 weights are unchanged.

### Named Rules

**The Two Weights Rule.** 700 for headings, buttons, and labels; 600 for nav links; 400 for everything that is read as a sentence. Nothing on the page uses 300, 500, or 800.

**The No-Webfont Rule.** Typography ships as a system stack. Adding a hosted font must be justified by a measured benefit, because it buys a network request and a layout shift on the audience's slowest connection.

## Layout

A single-column mobile flow that becomes a two- or three-column grid at 768px. Sections are the unit of rhythm: `3.5rem` vertical, `1.25rem` horizontal on desktop; `2.75rem` and `1rem` below 640px. Content grids cap at **70rem** and center; prose caps at **46rem** (section headings) and **34rem** (hero lead). The hero is a two-column split at 768px (`1.2fr 0.8fr`, min-height 60vh) with the graphic on the right.

Breakpoints are behavioral, not tokenized: **640px** tightens spacing and body type; **768px** reveals the horizontal nav, hides the menu toggle and the sticky CTA, shows the header CTA, and switches the grids to 2 columns (trust) and 3 columns (services, testimonials, contact). Anchored sections reserve `5rem` of scroll margin under the sticky header; below 768px the page reserves `5rem` of bottom padding so the sticky CTA never covers content.

### Named Rules

**The 70rem Bench Rule.** Nothing text-bearing is wider than 70rem; prose is narrower still. Full-bleed is reserved for background color, never for content.

**The 360px Floor Rule.** The page must hold at 360px with no horizontal scroll, and every interactive target is at least 44px tall. A layout that only works at 390px is broken.

## Elevation & Depth

Flat by default. Depth is tonal, not lifted: ink bands sit behind white sections and the accessories band uses a barely-there green-white, so the page separates into planes without a single card shadow. The one exception is the hero graphic, which floats with a wide, soft shadow — it is the only object on the page allowed to look physical.

### Shadow Vocabulary

- **Hero block** (`box-shadow: 0 12px 30px rgba(12, 16, 20, 0.18)`): the placeholder graphic in the hero only. Nothing else in the system uses a shadow.

### Named Rules

**The Flat-By-Default Rule.** Surfaces are flat at rest. If a new element needs a shadow to be understood, the layout is wrong — fix the spacing or the tonal band instead.

## Shapes

Rounded but not soft: **6px** on controls (buttons, menu toggle), **10px** on surfaces (cards, quotes, trust items), **16px** on the hero graphic. Cards and quotes are defined by a 1px `#D9D9D9` hairline; the accent is a bar, not a ring — 3px under the header, 4px on top of service cards, 4px on the left of trust items. Nothing is pill-shaped, nothing is clipped, no corner is fully square except the page's full-bleed bands.

### Named Rules

**The Edge Bar Rule.** Accent on a container is a single 3–4px bar on one edge. Lime never outlines a card on all four sides and never becomes a border ring.

## Components

### Buttons

Tactile and firm: solid fills, bold labels, 6px corners, a 1px lift on hover.

- **Shape:** 6px radius, minimum height 44px, padding 12px 20px, inline-flex centered.
- **Primary:** lime fill with ink text — the WhatsApp action, the header CTA, the skip link.
- **Secondary:** ink fill with white text — "Ver serviços" and the phone call.
- **Hover / Focus:** hover lifts 1px and dims to 95% brightness over 120ms; focus is a 3px ink outline offset 3px (the lime button needs an ink ring to stay visible).
- **No tertiary or ghost variant exists.** Do not add one without a real need.

### Cards / Containers

- **Corner Style:** 10px.
- **Background:** white, or `#F7F8F5` for the accessories band.
- **Border:** 1px `#D9D9D9` on all sides, plus a 4px lime bar on the top edge of service cards.
- **Shadow Strategy:** none — see Elevation & Depth.
- **Internal Padding:** 20px (`1.25rem`).

### Navigation

A white sticky bar with a 3px lime bottom border, the logo at 44px height on the left, links at weight 600, and the primary CTA on the right. Below 768px the links collapse into a full-width vertical list toggled by a 44px bordered "Menu" button; the CTA is hidden from the bar (it still exists in the hero and contact). Link hover shifts to graphite; the current section is not marked.

### Sticky Mobile CTA

A flat white bar fixed to the bottom of the viewport below 768px: one 3px lime top edge and one full-width primary button (max 22rem, 44px tall), with no shadow and no second accent. It carries the same WhatsApp handshake as every other CTA, so the action stays reachable after the hero scrolls away. The page reserves 5rem of bottom padding at the same width so the bar never covers the footer; the bar's own padding uses `env(safe-area-inset-bottom)` for phones with a home indicator. At 768px and up it is `display: none` — the header CTA takes over.

### Trust Item (signature)

A translucent white card (6% opacity) on the ink band, 10px radius, 18px padding, with a 4px lime bar on the left. The fact is a bold `strong` on its own line; the explanation sits under it in `#D9D9D9`. This is the page's most distinctive pattern: a claim and its proof in one block, marked by an edge rather than an icon.

### Testimonial Quote

White blockquote, 1px hairline, 10px radius, 20px padding, quote at 1.05rem, attribution at 0.9rem in graphite. The current quotes are illustrative placeholders and are marked as such in the HTML; the component must not be presented as verified proof until real quotes replace them.

### Section Heading

Centered, capped at 46rem, `h2` plus a graphite subtitle, with 2rem of space below. Every section except the hero opens with one; it is the page's main rhythm marker.

## Do's and Don'ts

### Do:

- **Do** keep lime to ≤10% of a viewport: buttons, edge bars, the header underline, the skip link.
- **Do** put dark bands behind facts (trust, footer) and keep long prose on white.
- **Do** use 44px minimum height for every button, link target, and the menu toggle.
- **Do** keep the radius split: 6px controls, 10px surfaces, 16px hero art.
- **Do** let the 1px hairline and one 3–4px accent bar define a container.
- **Do** keep text on lime as ink (`#0C1014`); lime text on white fails AA.
- **Do** mark any stand-in content (hero graphic, testimonials) as a placeholder in the code.
- **Do** keep the WhatsApp action within reach on phones: one sticky bar below 768px, hidden above it, with the page reserving room for it.
- **Do** author every type size as a `--size-*` token; a role inherited from the browser is a gap in the scale.

### Don't:

- **Don't** introduce the generic repair-shop template look: corporate blue, stock icons, purple gradients, 3D illustrations.
- **Don't** turn the page into a store: no cart, no struck-through prices, no discount badges, no carousels.
- **Don't** add glassmorphism, glowing borders, or animation on every element.
- **Don't** add a shadow to cards, quotes, or the header.
- **Don't** outline a card in lime on all four sides.
- **Don't** introduce a webfont, a second type family, or weights outside 400/600/700.
- **Don't** use `(91) 98524-2860` (the number printed in the logo art) as a contact; the only attendance number is `(91) 99345-5018`.
- **Don't** present the illustrative testimonials as real customer proof.
