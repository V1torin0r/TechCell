---
name: TechCell
description: Assistência técnica de celulares em Barcarena/PA — página única, painel de ordens de serviço sobre tinta.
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
  headline:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1.17rem"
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
  queueNumeral:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1
  ticketNumeral:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.1
  quote:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.5
  compactBody:
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  paper: "2px"
  panel: "4px"
  control: "6px"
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
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "44px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.paper-white}"
    border: "1px solid {colors.paper-white}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "44px"
  os-ticket:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.workshop-ink}"
    rounded: "{rounded.panel}"
    padding: "24px"
  service-ticket:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.workshop-ink}"
    border: "1px solid {colors.bench-line}"
    rounded: "{rounded.paper}"
    padding: "20px"
  board:
    backgroundColor: "{colors.workshop-ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.panel}"
    padding: "32px 20px"
  sticky-cta:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.workshop-ink}"
    padding: "8px 16px"
    height: "63px"
---

# Design System: TechCell

## Overview

**Creative North Star: "O Painel da Banca" (The Bench Board).**

The page behaves like the order board behind a neighborhood repair counter: a painted near-black surface where every repair front is a numbered service ticket, and where the visitor can open their own ticket in one step. The board is the world's material, not a picture pasted onto a landing page. A visitor recognizes the counter before they read a sentence, reads six ticketed services at a glance, and acts on a lime ticket button.

This replaces the earlier "workshop sign" world. The palette is unchanged because the client pinned the logo's lime, white, black and gray; the composition, component vocabulary, and material are replaced. Hierarchy comes from scale, weight, and the board's ruled rows — not from shadows, icon tiles, gradients, or a gallery of equal marketing cards. Type is one system stack, so the page loads instantly for a visitor on a phone in a hurry.

The system is **direct, legible, and working**. It is built for someone worried about a broken phone, not for a design audience: trust is shown with a free quote, a real address, hours, a phone number, and six named repair fronts.

**Key characteristics:**
- The ink board is the dominant surface; white paper tickets sit on it like jobs clipped to a counter.
- Lime marks a ticket number, an action, and an edge — never a paragraph.
- A two-field ticket in the first viewport composes the WhatsApp message; the action works, not just points.
- State is a word ("Atendimento aberto", "Em análise"), never a color alone.
- Flat by default, one authored reveal moment, no invented photography.

## Colors

The palette is a binding client constraint: the logo's lime, white, black and gray were kept; a dark green (`#0D4715`) was considered and discarded.

### Primary

- **Lime de Sinalização** (`#75DD02`): fills primary buttons, the ticket-number chips, the header underline, the sticky bar's top edge, the skip link, and focus rings on dark surfaces. Never body text on white — that fails AA. Held to ≤10% of any viewport.

### Secondary

- **Preto de Oficina** (`#0C1014`): the painted board behind the hero, the guarantees, the service tickets, and the contact close; text on lime; near-black rather than pure black.

### Neutral

- **Branco Papel** (`#FFFFFF`): the page canvas and every ticket.
- **Cinza Grafite** (`#666666`): supporting prose on paper.
- **Cinza de Bancada** (`#D9D9D9`): 1px hairlines on tickets and quotes; secondary text on ink.
- **Papel Esverdeado** (`#F7F8F5`): the accessories band, separating it without a border.

### Named rules

**The Signal Rule.** Lime marks an action, an edge, or a ticket identity. Lime filling space for emphasis is wrong.

**The Board Rule.** Dark surfaces carry the working material — tickets, facts, the close. Explanatory paragraphs stay on paper.

## Typography

**Display and body:** "Segoe UI" with Roboto, Arial, sans-serif. No webfont: no network request, no layout shift, native feel on the audience's phones.

**Character:** weight and scale carry personality — 700 for headings, ticket numbers, buttons, and stamped labels; 600 for nav links; 400 for anything read as a sentence. No 300, 500, or 800.

### Hierarchy

- **Display** (700, `clamp(2rem, 7vw, 3.4rem)`, 1.15, tracking −0.03em): the hero `h1` only.
- **Headline** (700, 1.5rem): section `h2`.
- **Ticket number** (700, 1.75rem, tabular numerals): the lime chip on each service ticket.
- **Queue number** (700, 1.5rem, tabular numerals): the three example jobs in the first viewport.
- **Title** (700, 1.17rem): `h3` on tickets and contact items.
- **Label** (700, 0.8rem, uppercase, 0.08em tracking): stamped field names and states.
- **Lead** (400, 1.1rem, 1.5): the hero sentence, capped at 38rem.
- **Body** (400, 1rem, 1.5): prose; 15px below 640px.
- **Quote** (400, 1.05rem) and **Small** (400, 0.9rem): testimonials and attributions.

Every size is a `--size-*` token; no role inherits a browser default.

### Named rules

**The Two Weights Rule.** 700 for headings, buttons, labels and numerals; 600 for nav links; 400 for sentences.

**The No-Webfont Rule.** Typography ships as a system stack unless a measured benefit justifies a hosted face.

## Layout

A single-column flow that becomes a two-column hero and three-column ticket grid at 768px. Content caps at **70rem**, prose at **46rem**, hero lead at **38rem**. Sections carry `3.5rem` vertical and `1.25rem` horizontal padding (`2.75rem`/`1rem` below 640px). Anchored sections reserve `5rem` under the sticky header; below 768px the page reserves `5rem` of bottom padding for the sticky CTA.

Breakpoints are behavioral: **640px** tightens spacing and body type; **768px** reveals horizontal nav and the header CTA, hides the menu toggle and sticky bar, and switches grids.

### Named rules

**The 70rem Bench Rule.** Nothing text-bearing is wider than 70rem; full-bleed is background color only.

**The 360px Floor Rule.** The page holds at 360px with no horizontal scroll; every interactive target is at least 44px tall.

## Elevation & Depth

Flat. Depth is tonal: ink board, white paper, barely-green accessories band. No shadows anywhere in the system.

**The Flat-By-Default Rule.** If an element needs a shadow to be understood, fix the spacing or the band instead.

## Shapes

Three radii: **2px** on paper tickets and quote blocks, **4px** on the ticket form and the service board, **6px** on controls. Corners are nearly square — a form or a ticket, not a soft marketing card. Hairlines and ruled rows define containers; lime never outlines a box on all four sides.

**The Edge Rule.** Accent is a single edge: 3px under the header, 3px above the sticky bar. Lime chips mark ticket identity, not decoration.

## Components

### Buttons

- **Shape:** 6px radius, 44px minimum height, 12px 20px padding, bold label.
- **Primary:** lime fill, ink text — the ticket action, header CTA, contact CTA, sticky bar.
- **Secondary:** transparent with a 1px white border and white text on ink — the phone call.
- **Hover / Focus:** 1px lift and 5% dim over 120ms; focus is a 3px ring offset 3px (ink on paper, lime on ink).
- No tertiary or ghost variant exists.

### Order ticket (signature, first viewport)

A white panel on the ink board: a stamped uppercase label, two labeled text fields with underline rules, a full-width lime action, and a one-line note about free diagnosis and authorization. With JavaScript, the fields write the model and problem into the WhatsApp message; without it, the fields hide and the same link works with editable placeholders.

### Service ticket (signature, board)

A white paper ticket on the ink board: a lime number chip, an `h3` service name, a short description, and a ruled state line ("Atendimento aberto"). Six tickets, numbered 01–06, cover the six real service fronts. Number and state are information, not decoration.

### Guarantee row

Four facts on the ink band, separated by hairlines, each a bold claim with a short explanation in `#D9D9D9`.

### Testimonial quote

White paper block, 1px hairline, 2px radius. The current quotes are illustrative placeholders, marked in the HTML and stated in the section copy; they are not customer proof until authorized real quotes replace them.

### Navigation

White sticky bar with a 3px lime bottom edge, 44px logo, 600-weight links, lime CTA on the right. Below 768px the links collapse into a toggled vertical list; the CTA moves to the hero and the sticky bar.

### Sticky mobile CTA

Flat white bar below 768px with a 3px lime top edge and one full-width primary button; hidden above it. The page reserves room so it never covers the footer.

## Do's and Don'ts

### Do

- Do keep lime to ≤10% of a viewport: buttons, ticket chips, edges, focus on dark.
- Do keep the ink board behind working material and long prose on paper.
- Do use 44px minimum for every button, link, input, and menu toggle.
- Do keep the radius split: 2px paper, 4px panels, 6px controls.
- Do show state as a word or stamp, never as color alone.
- Do keep text on lime as ink (`#0C1014`); lime text on white fails AA.
- Do mark stand-in content (testimonials) as illustrative in code and in the UI.
- Do keep the WhatsApp action within reach on every phone viewport.
- Do author every size and radius as a token.

### Don't

- Don't introduce the generic repair-shop template: corporate blue, stock icons, purple gradients, 3D illustrations.
- Don't turn the page into a store: no cart, no struck-through prices, no discount badges, no carousels.
- Don't add glassmorphism, glowing borders, or animation on every element.
- Don't add shadows to tickets, quotes, panels, or the header.
- Don't outline a ticket in lime on all four sides.
- Don't introduce a webfont, a second family, or weights outside 400/600/700.
- Don't use `(91) 98524-2860` (printed in the logo art) as a contact; only `(91) 99345-5018`.
- Don't present the illustrative testimonials as real customer proof.
