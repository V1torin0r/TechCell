# AGENTS.md

Guia do harness para agentes e pessoas que trabalham neste repositório.

## Projeto

TechCell é uma assistência técnica de celulares em Barcarena/PA. O site é estático
(HTML5 + CSS3 + ES modules), sem framework, build, CDN, backend ou dependência de
runtime. Ele tem duas páginas:

- `index.html` — home / vitrine de marca.
- `troca-de-vidro.html` — página do diferencial: troca só do vidro.

## Ordem de leitura

1. `PRODUCT.md`
2. `DESIGN.md`
3. `docs/CONTENT.md`
4. `docs/DECISIONS.md`
5. `docs/superpowers/specs/2026-12-06-techcell-brand-site-design.md`

O spec é a autoridade vinculante. Em caso de conflito, ele vence os demais documentos.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor estático local em `http://localhost:8000` (porta via `PORT`). |
| `npm test` | Suíte nativa do Node (`node --test`), sem dependências. |
| `npm run check` | Testes + auditoria de mocks (`node scripts/check-mocks.js`). |
| `npm run check:mocks` | Apenas a auditoria de mocks. |
| `npm run release:check` | Testes + auditoria com `--fail-on-mock`; falha se houver mock. |

## Política de conteúdo

- **Real onde existe fato.** Endereço, horário, telefone, serviços, garantia, formas
  de pagamento e Instagram são fatos confirmados. Não invente prazo, preço, número,
  depoimento ou prova.
- **Mock só onde falta prova.** Todo conteúdo mock fica marcado no HTML com
  `data-mock="<id>"` e listado em `content/mocks.json`.
- O manifesto tem o formato
  `{ "version": 1, "items": [{ "id", "page", "type", "note" }] }` e é a única fonte
  dos IDs permitidos.
- `npm run check:mocks` falha quando um `data-mock` não está no manifesto.
- `npm run release:check` falha enquanto qualquer `data-mock` existir no HTML.

## Definição de pronto

- **M1 — Dev-complete:** as duas páginas existem com copy real e mocks etiquetados;
  `npm test` e `npm run check` passam; `npm run release:check` falha de propósito e
  lista exatamente os mocks pendentes. O site é navegável e revisável, mas não publicável.
- **M2 — Publicável:** todos os mocks foram substituídos por material real ou removidos;
  `npm run release:check` passa; domínio e Perfil da Empresa no Google foram decididos.
  Só então a publicação acontece.

## Mapa de arquivos

```
index.html                  home
troca-de-vidro.html         página do diferencial (troca de vidro)
assets/css/styles.css       sistema visual compartilhado
assets/js/contact.js        construtores dos links oficiais
assets/js/main.js           header, menu, ficha, barra fixa, reveal
assets/js/glass.js          animação-assinatura da página de vidro
assets/img/                 logo, favicon e gráficos SVG
scripts/dev-server.js       servidor local
scripts/check-mocks.js      auditoria de conteúdo mock
content/mocks.json          manifesto de mocks
tests/                      suíte node --test
docs/CONTENT.md             inventário real/mock/falta
docs/DECISIONS.md           registro de decisões (ADRs)
docs/superpowers/specs/     design document
docs/superpowers/plans/     plano de implementação
AGENTS.md                   este guia
```

## Fatos oficiais

| Campo | Valor |
| --- | --- |
| Nome | TechCell |
| Assinatura da logo | Manutenção técnica em celulares |
| Endereço | Jerônimo Pimentel, 1215 - Barcarena, PA - CEP 67400-212 |
| Horário | Segunda a sábado, 8h às 18h |
| WhatsApp e ligação | (91) 99345-5018 |
| Link de WhatsApp | `https://wa.me/5591993455018` |
| Link de ligação | `tel:+5591993455018` |
| Instagram | `https://www.instagram.com/techcell_ofc1/` |
| Tempo de mercado | Mais de 3 anos em Barcarena |
| Diagnóstico e orçamento | Gratuitos |
| Garantia | Existe; prazo não informado — não inventar |
| Pagamento | Dinheiro, Pix, cartões de débito e crédito |
| Atende | Android e iPhone |

O número impresso na arte da logo, `(91) 98524-2860`, **nunca** é contato. Não o torne
clicável nem o use em copy.

## Nunca faça

- Usar `(91) 98524-2860` como contato; o único número oficial é `(91) 99345-5018`.
- Inventar prova, preço, prazo, garantia, avaliação, número ou fato.
- Publicar depoimento sem autorização expressa de quem o disse.
- Reintroduzir o marquee/carrossel infinito.
- Adicionar requisição externa: CDN, webfont, analytics, imagem remota ou dependência
  de runtime.
- Publicar mock; ele é bloqueado por `npm run release:check`.
- Redesenhar, recolorir ou alterar a arte da logo.
- Commitar `.opencode/`; ele é ferramenta local.
