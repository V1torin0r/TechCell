# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People in Barcarena/PA whose phone is broken, slow, or misbehaving — Android or iPhone — and who need it fixed without guesswork. They arrive from local Google search ("assistência de celular em Barcarena"), Instagram/Facebook, WhatsApp, a neighbor's recommendation, or a shared promo image with the shop's number. Most arrive on a phone, often in a hurry, and are not technical.

## Product Purpose

A single static landing page for TechCell, a small cell-phone repair shop. It exists to be found in local search, earn trust in the first seconds, and move the visitor into a WhatsApp conversation with as little friction as possible. Success means the page is discovered for local repair queries, reads as a real and competent shop, and produces qualified WhatsApp contacts — not that it maximizes traffic or sells online.

## Positioning

The broadest repair portfolio available from one local shop: six real service fronts, from screen and glass replacement through battery and charging, audio/camera/sensors, motherboard deoxidation and microsoldering, software, and preventive maintenance — plus accessories and screen protectors. A neighboring shop that only swaps screens cannot truthfully claim the same range.

## Operating Context

- Physical shop at Jerônimo Pimentel, 1215 - Barcarena, PA - CEP 67400-212; walk-in and WhatsApp service, Monday to Saturday, 8h–18h.
- One official attendance number, used for both WhatsApp and calls: (91) 99345-5018. The number printed in the logo art, (91) 98524-2860, is not an attendance number and must never become a clickable contact.
- Free diagnosis and quote before the customer authorizes a repair; service guarantee (no term was specified — do not invent one).
- Payment by cash, Pix, debit and credit cards.
- Instagram: https://www.instagram.com/techcell_ofc1/.
- No Google Business Profile exists yet; the owner plans to create one outside the page's scope.
- Domain and hosting are undecided and owned by the client; the page must stay portable to any static host.
- The primary audience reaches the page on a phone, usually from a social app or search result.

## Capabilities and Constraints

- Static HTML5 + CSS3 + vanilla ES modules. No framework, bundler, CDN, backend, database, or runtime npm dependency; no build step.
- Language is pt-BR and all customer-facing copy is in Portuguese.
- Contact actions are real links: WhatsApp via `https://wa.me/5591993455018` and calls via `tel:+5591993455018`; the page must keep working without JavaScript. With JavaScript, every WhatsApp CTA shares one composed message from the ticket fields and blocks an empty send rather than opening a blank template.
- Local SEO is a product capability: localized title/meta, `lang="pt-BR"`, and `ElectronicsStore` JSON-LD with name, image, address, telephone, opening hours, `areaServed` for Barcarena, and Instagram `sameAs`. The schema `url` waits for the client's domain decision.
- Mobile-first layout must hold at 360px with no horizontal scroll and touch targets of at least 44px.
- The six service categories, the trust facts, and the address/hours/phone values are fixed facts and must appear verbatim; see `docs/superpowers/plans/2026-11-22-techcell-landing-page.md`.
- Not an e-commerce store: accessories are presented as part of the service, with no cart or checkout.
- No map embed and no Google reviews, because no Google Business Profile exists.
- No invented photography: the identity comes from the logo, typography, and icons.
- Customer quotes must never be published without authorization. The former illustrative testimonials were replaced by a verifiable proof ledger (real address, hours, phone, 3+ years, Instagram); only authorized real quotes may be added later.
- Tests run with Node's built-in runner (`npm test`), with no installs; they assert the factual strings, contact links, palette, contrast, responsive layout, and basic accessibility.

## Brand Commitments

- Name: TechCell. Logo tagline: "Manutenção técnica em celulares".
- The client explicitly chose to keep the logo's colors: lime green, white, black, and gray. `#0D4715` was considered and discarded. The exact palette lives in the code and tests; it is a binding identity constraint, not a suggestion.
- Voice: direct, no-nonsense, fair-price, confident assistance. Explain what will be done and what it costs; avoid jargon.
- Use the transparent-background logo (`assets/img/logo-techcell.png`) in the interface; keep the original (`assets/img/logo-original.png`) as the source. The favicon is a crop of the transparent logo.
- The logo art is fixed: do not redraw it, recolor it, or treat its printed phone number as a contact.

## Evidence on Hand

Real, client-confirmed facts usable in copy:

- Address: Jerônimo Pimentel, 1215 - Barcarena, PA - CEP 67400-212
- Hours: Segunda a sábado, 8h às 18h
- Official phone/WhatsApp: (91) 99345-5018
- Instagram profile: https://www.instagram.com/techcell_ofc1/
- Guarantee on service (no term specified), free diagnosis and quote, more than 3 years in business, many loyal customers.
- Payments: cash, Pix, debit and credit cards.
- Six service categories and their real sub-services: `servi_os_de_assist_ncia_t_cnica_de_celulares.md`.
- Accessories: cases, cables, homologated chargers, and screen protectors.
- Logo assets at the repository root and in `assets/img/`.

Known absences future work must not fabricate: no real customer testimonials, no shop or repair photography, no Google reviews or Business Profile, no published price list, no guarantee term, no sales or customer-count benchmarks, and no domain or hosting decision.

## Product Principles

1. **Local search first.** Every structural and copy decision serves being found for "assistência de celular em Barcarena" and nearby queries.
2. **Trust before persuasion.** Lead with verifiable facts — real address, hours, phone, guarantee, free diagnosis — never with invented proof.
3. **Shortest path to a conversation.** WhatsApp is the primary action and the phone the secondary one; remove every unnecessary step between the visitor and a human.
4. **Say it plainly.** Write for someone worried about a broken phone, not for a technician; name the problem and what solving it involves.
5. **One portable page.** Keep it static, dependency-free, and deployable to any host the client chooses later.

## Accessibility & Inclusion

- WCAG AA contrast is required. Lime green (`#75DD02`) fails as text on white and is therefore a background/graphic color only; text on green is ink.
- Mobile-first, readable at 360px, with touch targets of at least 44px.
- Keyboard-operable navigation and contact actions, visible focus, a skip link, semantic landmarks, and non-empty alt text.
- Content must remain usable with JavaScript disabled; scripts are progressive enhancement only.

## Diferencial principal (troca de vidro)
- A única assistência de Barcarena que faz **troca só do vidro** quando o display e o touch continuam funcionando.
- Comparativo honesto: quando o módulo está danificado, a solução é a troca de tela (serviço que a TechCell também faz).
- A página dedicada é `troca-de-vidro.html`; a home (`index.html`) é a vitrine da marca.

## Política de conteúdo
- Real onde existe fato; mock só onde falta prova.
- Mock marcado com `data-mock`, listado em `content/mocks.json` e bloqueado por `npm run release:check`.
- Sem analytics, sem cookies, sem requisição externa, sem depoimento/foto/preço inventado.
