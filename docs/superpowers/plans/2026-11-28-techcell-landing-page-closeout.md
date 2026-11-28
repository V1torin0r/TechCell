# TechCell Landing Page — Closeout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fechar a landing page já implementada — commitar o trabalho pendente, dar um comando único de execução local e verificar os comportamentos que só aparecem em condições específicas antes da publicação.

**Architecture:** A página é HTML estático com CSS e módulos ES nativos; nada do que falta é uma feature nova. O trabalho pendente vive no working tree e já passou por TDD. Este plano apenas o incorpora ao histórico, acrescenta um script de servidor local sem dependências e executa um gate de verificação explícito. Nenhuma decisão de produto (depoimentos, `AutoRepair`, domínio, Perfil no Google) é reaberta aqui.

**Tech Stack:** HTML5, CSS3, vanilla ES modules, Node built-in test runner, Python 3.15.2 `http.server`. Sem framework, bundler, CDN, backend ou dependência npm de runtime.

**Spec:** `docs/superpowers/specs/2026-11-22-techcell-landing-page-design.md` (aprovada), com `PRODUCT.md`, `DESIGN.md` e o shape brief confirmado na sessão de 2026-11-28 como contexto de superfície.

## Global Constraints

- Static HTML5 + CSS3 + vanilla ES modules. No framework, bundler, CDN, backend, database, or runtime npm dependency; no build step.
- Language is pt-BR and all customer-facing copy is in Portuguese.
- One official attendance number, used for both WhatsApp and calls: (91) 99345-5018. The number printed in the logo art, (91) 98524-2860, must never become a clickable contact.
- The three testimonials on the page are illustrative placeholders, marked in the HTML and in the README. They are not real customer statements.
- No Google Business Profile exists; no map embed, no Google reviews, no invented photography, no published prices, no guarantee term, no customer counts.
- Palette is binding: lime `#75DD02`, ink `#0C1014`, white, gray, light gray. `#0D4715` is discarded. Lime is background/graphic only — it fails AA as text on white.
- Mobile-first: holds at 360px with no horizontal scroll, touch targets ≥44px, WCAG AA, keyboard-operable, usable with JavaScript disabled.
- All type sizes come from `--size-*` tokens; weights are limited to 400/600/700. No webfont, no second family.
- Accent on containers is a single 3–4px edge bar, never a ring. Only the hero block has a shadow.
- Accessories stay part of the service narrative; no cart, checkout, struck-through prices, discount badges, or carousels.

## Review Focus

- **360px with the fixed CTA** — a phone at 360px must not scroll horizontally and the bar must not cover the footer; pinned by `tests/css.test.js` "mobile layout reserves room so the sticky CTA never covers content" plus the 360×800 capture in Task 3.
- **`prefers-reduced-motion: reduce`** — sections must appear without fade and scrolling must not be smooth; pinned by the two reduced-motion tests in `tests/css.test.js`, re-run in Task 1 and emulated in Task 3.
- **Keyboard focus on ink bands** — the 3px ink ring disappears on dark surfaces; pinned by "keyboard focus uses an ink ring and a lime ring on ink bands" in `tests/css.test.js` and by Tab navigation in Task 3.
- **JavaScript disabled on mobile** — the nav would be `display:none` with no toggle; pinned by "navigation stays usable when JavaScript is disabled" in `tests/page.test.js` and by the no-JS check in Task 3.
- **WhatsApp prefill drift across four links** — a single edited href would send an unqualified contact; pinned by "every WhatsApp href matches the builder output" in `tests/page.test.js`, re-run in Tasks 1 and 3.

---

### Task 1: Incorporar a implementação pendente ao histórico

**Files:**
- Modify: `assets/css/styles.css`, `assets/js/main.js`, `index.html`, `tests/css.test.js`, `tests/main.test.js`, `tests/page.test.js`, `DESIGN.md`, `.impeccable/design.json`

**Interfaces:**
- Consumes: os testes já escritos e verificados em vermelho→verde nesta sessão.
- Produces: uma árvore limpa e um commit de base para Tasks 2 e 3.

- [ ] **Step 1: Confirmar o conjunto exato de arquivos alterados**

Run: `git status --short`
Expected: exatamente os 8 arquivos acima como ` M`, mais os diretórios de ferramenta `.claude/` e `.opencode/` como `??`. Nenhum outro arquivo de produto modificado.

- [ ] **Step 2: Rodar a suíte completa**

Run: `npm test`
Expected: `tests 52`, `pass 52`, `fail 0`.

- [ ] **Step 3: Rodar o detector mecânico**

Run: `.opencode\skills\impeccable\scripts\impeccable.cmd detect --json --changed`
Expected: somente avisos `side-tab`, `border-accent-on-rounded` e `hero-eyebrow-chip`, todos fixados no `DESIGN.md`. Nenhum `tight-leading` e nenhum `design-system-font-size`.

- [ ] **Step 4: Commitar**

```bash
git add -- assets/css/styles.css assets/js/main.js index.html tests/css.test.js tests/main.test.js tests/page.test.js DESIGN.md .impeccable/design.json
git commit -m "feat: harden accessibility, type scale and contact flow on landing page"
```

- [ ] **Step 5: Verificar o commit**

Run: `git log -1 --oneline` e `git status --short`
Expected: o novo commit no topo; `status` mostra apenas `.claude/` e `.opencode/`.

### Task 2: Comando único de execução local

**Files:**
- Modify: `package.json:5-7`
- Test: `tests/package.test.js` (criar)

**Interfaces:**
- Consumes: Python 3.15.2 disponível como `python` no PATH (verificado na sessão).
- Produces: `npm run dev`, servindo a raiz do projeto em `http://localhost:8000`. Nenhuma dependência nova.

- [ ] **Step 1: Escrever o teste que falha**

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

test("dev script serves the project over HTTP on port 8000", () => {
  assert.ok(pkg.scripts.dev, "missing dev script");
  assert.match(pkg.scripts.dev, /http\.server/);
  assert.match(pkg.scripts.dev, /8000/);
});
```

- [ ] **Step 2: Verificar que falha**

Run: `node --test tests/package.test.js`
Expected: FAIL com "missing dev script".

- [ ] **Step 3: Implementar o script mínimo**

Em `package.json`, acrescentar à seção `scripts`:

```json
"dev": "python -m http.server 8000"
```

- [ ] **Step 4: Verificar que passa e que a suíte segue verde**

Run: `node --test tests/package.test.js`, depois `npm test`
Expected: PASS no primeiro; `tests 53`, `pass 53`, `fail 0` no segundo.

- [ ] **Step 5: Verificar o comportamento real do servidor**

Run: `npm run dev` em segundo plano, depois `Invoke-WebRequest http://localhost:8000 -UseBasicParsing`.
Expected: `StatusCode 200` e o conteúdo contém `Assistência de celular em Barcarena`. Encerrar o servidor em seguida.

- [ ] **Step 6: Commitar**

```bash
git add -- package.json tests/package.test.js
git commit -m "chore: add local dev server script"
```

### Task 3: Gate final de verificação e publicação

**Files:** nenhum arquivo de produto. Esta tarefa produz uma checklist assinada; se aparecer um defeito, pare e abra uma tarefa nova antes de continuar.

**Interfaces:**
- Consumes: `npm run dev` da Task 2 e os testes das Tasks 1–2.
- Produces: confirmação de que os comportamentos invisíveis no uso normal funcionam, e a lista do que ainda depende do cliente.

- [ ] **Step 1: Subir e abrir em 360×800**

Run: `npm run dev`, abrir `http://localhost:8000`, DevTools → modo dispositivo → 360×800.
Expected: sem scroll horizontal; barra fixa visível no fim da viewport; botão com ≥44px de altura.

- [ ] **Step 2: Verificar movimento reduzido**

DevTools → `Ctrl+Shift+P` → "Emulate CSS media feature prefers-reduced-motion: reduce" → recarregar.
Expected: seções visíveis imediatamente, sem fade; rolagem sem animação suave.

- [ ] **Step 3: Verificar teclado e faixas escuras**

Navegar só com `Tab`.
Expected: contorno de 3px visível; dentro de `.trust-band` e `.site-footer` o contorno é verde-lima.

- [ ] **Step 4: Verificar sem JavaScript**

`Ctrl+Shift+P` → "Disable JavaScript" → recarregar em 360px.
Expected: links de navegação visíveis; botão "Menu" ausente; CTA do WhatsApp ainda funciona.

- [ ] **Step 5: Reexecutar as verificações automáticas**

Run: `npm test` e `git status --short`.
Expected: `tests 53`, `pass 53`, `fail 0`; nenhum arquivo de produto não commitado.

- [ ] **Step 6: Registrar os bloqueios externos**

Expected, sem código a escrever: depoimentos reais autorizados (decisão atual: manter os ilustrativos marcados), domínio/hospedagem e criação do Perfil da Empresa no Google permanecem com o cliente. `AutoRepair` permanece como decidido.

## Self-Review

- **Spec coverage:** o brief aprovado descreve uma página já implementada; nenhuma seção dele exige código novo. As lacunas reais são histórico (Task 1), execução local (Task 2) e verificação (Task 3). Nenhuma decisão de produto foi reaberta.
- **Step scan:** cada passo tem um comando ou uma ação com resultado observável; não há "tratar casos" genérico.
- **Type consistency:** não há funções ou assinaturas novas; o único identificador novo é o script `dev`, usado de forma idêntica em Task 2 e Task 3.
- **Review Focus:** os cinco riscos listados têm teste nomeado no Task 1 ou 2 e verificação manual no Task 3.
- **Proportion:** o plano é curto porque a implementação já existe; não transcreve o código da página.
