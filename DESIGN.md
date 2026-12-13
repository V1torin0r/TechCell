---
name: TechCell
description: Assistência técnica de celulares em Barcarena/PA — Ateliê de precisão. Home em bancada escura iluminada e página de troca de vidro em dossiê claro.
colors:
  signal-lime: "#75DD02"
  workshop-ink: "#0C1014"
  paper-white: "#FFFFFF"
  graphite: "#666666"
  bench-line: "#D9D9D9"
  paper-tint: "#F7F8F5"
typography:
  display:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace"
    fontSize: "clamp(2.25rem, 8vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.05em" 
  headline:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace"
    fontSize: "1.17rem"
    fontWeight: 700
    lineHeight: 1.15
  lead:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace"
    fontSize: "0.8rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.1em"
  readout:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.1em"
  control:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.04em"
  small:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.5
  queueNumeral:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1
  ticketNumeral:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1
  compactBody:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif"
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
  section: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.workshop-ink}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "44px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.paper-white}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "44px"
  button-ink:
    backgroundColor: "{colors.workshop-ink}"
    textColor: "{colors.paper-white}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "44px"
  senha-slip:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.workshop-ink}"
    rounded: "{rounded.paper}"
    padding: "24px"
  senha-row:
    backgroundColor: "transparent"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.paper}"
    padding: "22px 0"
  ink-field:
    backgroundColor: "{colors.workshop-ink}"
    textColor: "{colors.paper-white}"
    padding: "48px 20px"
  sticky-cta:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.workshop-ink}"
    padding: "8px 16px"
    height: "63px"
---

# Design System: TechCell

## Overview

**Creative North Star: "O Painel de Senhas Vivo" (The Live Ticket Board).**

The page behaves like the illuminated service panel behind a neighborhood repair counter: a near-black dot-matrix field where six senhas are called in order and where the visitor composes their own senha in one step. The board is the material of the page, not a picture pasted onto a landing page. A visitor recognizes a working counter before reading a sentence, reads six ticketed repair fronts at a glance, and acts on a lime action that composes a real WhatsApp message.

This replaced the earlier "Bench Board" world. The palette is unchanged because the client pinned the logo's lime, white, black and gray; the field, type voices, component vocabulary and motion are replaced. Hierarchy comes from the readout type, lit lime numerals, ruled rows and the rolling line — never from shadows, icon tiles, gradients or a gallery of equal marketing cards.

The system is **live, direct and legible**. It is built for someone worried about a broken phone, not for a design audience: trust is shown with a free quote, a real address, hours, a phone number and six named repair fronts.

**Key Characteristics:**
- The dot-matrix ink field is the dominant surface; a printed white senha slip carries the working ticket on it.
- Lime is emitted light: lit text, senha numerals, the action and the two 3px edges — never a paragraph.
- A rolling ticker, a senha state flip and a scroll-linked rail give the board one motion grammar.
- Readout type is a monospace system stack; sentences stay in the prose system stack.
- Flat by default, no invented photography, and verifiable facts instead of stand-in proof.

## Colors

The palette is a binding client constraint: the logo's lime, white, black and gray were kept; a dark green (`#0D4715`) was considered and discarded.

### Primary

- **Luz de Sinalização** (`#75DD02`): emitted light on the ink field — lit words, senha numerals, the dot-matrix strip, the rolling ticker, the primary action, the 3px header and sticky-bar edges, the skip link and focus rings on dark. Never body text on white (fails AA). Held to ≤10% of any viewport.

### Secondary

- **Preto de Oficina** (`#0C1014`): the field behind the hero, the guarantees, the six senhas, the contact close and the footer; text on lime; near-black rather than pure black.

### Neutral

- **Branco Papel** (`#FFFFFF`): the printed senha slip, the proof section and the reading surfaces.
- **Cinza Grafite** (`#666666`): supporting prose on paper and field labels on the slip.
- **Cinza de Bancada** (`#D9D9D9`): 1px hairlines on paper and secondary text on ink.
- **Papel Esverdeado** (`#F7F8F5`): the accessories band and the blocked-CTA message.

### Named Rules

**The Signal Rule.** Lime marks light, an edge or a senha identity. Lime filling space for emphasis is wrong.

**The Printed Rule.** Long reading stays on paper; working material and facts stay on the lit field.

## Typography

**Readout voice:** a monospace system stack (`ui-monospace`, SFMono-Regular, Menlo, Consolas, Liberation Mono, monospace) for the display line, section headings, senha numerals, the ticker, labels, buttons and every measured fact. **Prose voice:** a sans system stack (`system-ui`, -apple-system, Segoe UI, Roboto, Arial, sans-serif) for sentences. No webfont: no network request, no layout shift, native feel on the audience's phones.

**Character:** the readout voice is squared and tabular, like type on a service display; the prose voice is neutral and quick. Weight carries hierarchy — 700 for display, headings, senhas, labels and buttons; 600 for navigation; 400 for sentences. No 300, 500 or 800.

### Hierarchy

- **Display** (700, `clamp(2.25rem, 8vw, 4.5rem)`, 1.03, tracking −0.04em): the hero `h1` only; the highlighted place name is lime with a 3px underline.
- **Headline** (700, 1.5rem): section `h2`.
- **Ticket number** (700, 1.75rem, tabular numerals): the lit senha numeral on each service row.
- **Queue number** (700, 1.5rem, tabular numerals): the three example jobs in the first viewport.
- **Title** (700, 1.17rem): `h3` on senha rows and contact items.
- **Label** (700, 0.8rem, uppercase, 0.1em tracking): stamped field names and the senha slip's state.
- **Readout** (700, 0.72rem, uppercase, 0.1em): ticker, status line and hero metadata.
- **Control** (700, 0.85rem, uppercase, 0.04em): button and inline-link labels.
- **Lead** (400, 1.1rem, 1.5): the hero sentence, capped at 38rem.
- **Body** (400, 1rem, 1.5): prose; 15px below 640px. Headings are balanced and paragraphs use `text-wrap: pretty`.

Every size is a `--size-*` token; no role inherits a browser default.

### Named Rules

**The Two Voices Rule.** Readouts use the monospace stack; sentences use the prose stack. A long passage never goes uppercase.

**The System Stack Rule.** Both voices ship as system stacks; no hosted face and no font request on a phone in a hurry.

## Layout

A single-column flow that becomes a two-column hero and a vertical senha board at 768px. Content caps at **70rem**, prose at **48rem**, hero lead at **38rem**, the example queue at **40rem** and the proof ledger at **48rem**. Sections carry `4rem` vertical and `1.25rem` horizontal padding (`3rem`/`1rem` below 640px). Anchored sections reserve `7rem` under the sticky header and ticker; below 768px the page reserves `5rem` of bottom padding for the sticky CTA. The ink field paints a 6px dot-matrix grid; the rolling ticker sits directly under the header.

Breakpoints are behavioral: **640px** tightens spacing and body type; **768px** reveals horizontal nav, the status line and header CTA, hides the toggle and sticky bar, and switches the hero to two columns with the six-senha summary at the right.

### Named Rules

**The 70rem Bench Rule.** Nothing text-bearing is wider than 70rem; full-bleed is background color only.

**The 360px Floor Rule.** The page holds at 360px with no horizontal scroll; every interactive target is at least 44px tall.

## Elevation & Depth

Flat. Depth is tonal and luminous: the dot-matrix ink field, the printed white slip, the barely-green accessories band. No shadows anywhere in the system.

**The Flat-By-Default Rule.** If an element needs a shadow to be understood, fix the spacing or the band instead.

## Shapes

Paper corners are nearly square: **2px** on the senha slip, **4px** on panels, **6px** on controls. Hairlines and ruled rows define containers. The slip carries a 6px row of lime LED dots at its top edge; lime never outlines a box on all four sides and no colored bar runs down one side of a box.

**The Edge Rule.** Accent is a single edge: 3px under the header, 3px above the sticky bar.

## Components

### Buttons

- **Shape:** 6px radius, 44px minimum height, 12px 20px padding, uppercase bold readout label, optional CSS-drawn chevron.
- **Primary:** lime fill, ink text — the senha action, header CTA and contact CTA.
- **Secondary:** transparent with a 1px white border and white text on ink — the phone call.
- **Ink:** ink fill, white text — the sticky mobile bar.
- **Hover / Focus:** color only, a 6% dim over 120ms with no lift; focus is a 3px ring offset 3px (ink on paper, lime on ink).

### Senha slip (signature, first viewport)

A printed white panel on the lit field: a 6px LED-dot strip, a stamped uppercase label and a single state word ("Aguardando" / "Senha pronta"), two ruled fields with the readout voice, a composed-message preview, a full-width lime action and a one-line note about free diagnosis and authorization. With JavaScript the fields write the model and problem into every WhatsApp CTA, show the message before sending, block an empty ticket with an inline error and flip the state once. Without it the fields hide and the same link works with editable placeholders.

### Senha row (signature, board)

A ruled row on the ink field: a lit lime numeral, a monospace service name, a short prose description and a small CSS chevron. Six rows numbered 01–06 cover the six real service fronts. A 2px rail beside the list fills with scroll progress; the numeral is identity, not a repeated status stamp. On desktop the first viewport also carries a compact six-senha summary at the right.

### Rolling ticker

A 38px strip under the header: a lime "Na banca" tag and a slow horizontal loop of short real service names. It is decorative (`aria-hidden`) and stops under reduced-motion; the same facts appear in the page body.

### Proof ledger

A ruled list of verifiable facts — address, hours, phone, years in business and Instagram — on paper, with hairline separations instead of cards. Stand-in testimonials are never substituted; a quote returns only with an authorized real statement.

### Navigation

Dark sticky header with a 3px lime bottom edge, a fixed logo on a paper chip, a monospace TechCell wordmark, the hours status line and lime CTA on the right. Below 768px links collapse into a toggled vertical list that closes on selection, Escape or an outside click.

### Sticky mobile CTA

Flat white bar below 768px with a 3px lime top edge and one full-width ink button; hidden above it. The page reserves room so it never covers the footer.

## Do's and Don'ts

### Do

- **Do** keep lime to ≤10% of a viewport: lit text, senha numerals, the action, the edges and focus on dark.
- **Do** keep the ink dot-matrix field behind working material and long prose on paper.
- **Do** give every button, link, input and menu toggle at least 44px.
- **Do** keep the radius split: 2px paper, 4px panels, 6px controls.
- **Do** show the senha state once, as a word, on the visitor's own slip.
- **Do** keep text on lime as ink (`#0C1014`); lime text on white fails AA.
- **Do** use verifiable facts instead of stand-in social proof.
- **Do** keep the WhatsApp action within reach on every phone viewport.
- **Do** author every size and radius as a token.

### Don't

- **Don't** introduce the generic repair-shop template: corporate blue, stock icons, purple gradients, 3D illustrations.
- **Don't** turn the page into a store: no cart, no struck-through prices, no discount badges, no carousels.
- **Don't** add glassmorphism, glowing borders or an effect on every element.
- **Don't** add shadows to the slip, rows, panels or header.
- **Don't** outline a senha in lime on all four sides or add a one-sided accent stripe.
- **Don't** set long passages in uppercase; the readout voice is for short labels and facts.
- **Don't** use `(91) 98524-2860` (printed in the logo art) as a contact; only `(91) 99345-5018`.
- **Don't** publish customer quotes without the speaker's authorization.

## Direção atual — Ateliê de precisão

- **Home (`index.html`)**: bancada escura iluminada (tinta + lima), ficha de atendimento, medida/rail, prova verificável.
- **Troca de vidro (`troca-de-vidro.html`)**: dossiê técnico em papel claro, comparativo módulo × vidro, FAQ, galeria antes/depois mockada.
- **Assinatura**: vidro SVG com trinca que se recompõe (`.glass-pane` / `.glass-crack`) e trilho de medida (`.measure-rail`).
- **Movimento**: só dentro de `@media (prefers-reduced-motion: no-preference)`; sem marquee/loop infinito.
- **Mock**: marcado com `data-mock` e bloqueado por `npm run release:check`.
