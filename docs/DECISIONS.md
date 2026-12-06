# Decisões — ADRs

Registro curto das decisões que moldam o site. Cada ADR é leve: contexto, decisão e
consequência. O spec em `docs/superpowers/specs/2026-12-06-techcell-brand-site-design.md`
é a autoridade vinculante.

## ADR-001: arquitetura híbrida (home + página de vidro)

- **Status:** aceito.
- **Contexto:** uma página única espremeria o diferencial da troca de vidro; um site
  completo exigiria mais conteúdo real do que existe.
- **Decisão:** a home vira vitrine de marca e `troca-de-vidro.html` ganha página própria.
- **Consequência:** duas páginas para manter, com mais profundidade para o diferencial e
  melhor SEO por serviço.

## ADR-002: direção visual Ateliê de precisão

- **Status:** aceito.
- **Contexto:** a identidade atual (campo escuro, lima e monoespaçada) funciona, mas
  precisava evoluir sem parecer template.
- **Decisão:** bancada de precisão iluminada na home e dossiê técnico em papel claro na
  página de vidro, dentro do mesmo sistema visual.
- **Consequência:** exige disciplina para não ficar frio ou industrial demais; a
  animação-assinatura do vidro deve ser contida.

## ADR-003: stack nativo, sem build/CDN

- **Status:** aceito.
- **Contexto:** o site precisa ser portátil para qualquer hospedagem estática.
- **Decisão:** HTML5, CSS3 e ES modules nativos, sem framework, bundler, CDN ou
  dependência de runtime. Testes com o runner nativo do Node.
- **Consequência:** zero instalação e zero build; efeitos avançados dependem de recursos
  nativos com fallback.

## ADR-004: política de mock e bloqueio de publicação

- **Status:** aceito.
- **Contexto:** a entrega M1 precisa de placeholders onde ainda falta prova real.
- **Decisão:** copy real onde existe fato; mock só onde falta prova, sempre marcado com
  `data-mock="<id>"` e listado em `content/mocks.json`. `npm run release:check` falha
  enquanto houver mock.
- **Consequência:** o site de desenvolvimento é revisável, mas não publicável; a
  publicação (M2) exige substituir ou remover todo mock.

## ADR-005: frase de exclusividade e limite da afirmação

- **Status:** aceito.
- **Contexto:** o cliente confirma que a TechCell é a única da região que troca só o
  vidro; "região" é uma afirmação mais difícil de defender que um recorte municipal.
- **Decisão:** publicar a versão forte limitada a Barcarena: "A única assistência de
  Barcarena que troca só o vidro."
- **Consequência:** não usar "única do Brasil", "melhor do estado" ou variações não
  confirmadas. O cliente deve guardar a evidência que sustenta a afirmação.

## ADR-006: remoção do marquee infinito

- **Status:** aceito.
- **Contexto:** a tira rolante atual era o único aviso do detector e não combinava com
  a direção de precisão.
- **Decisão:** remover o carrossel infinito; entra um trilho de medida que avança com o
  scroll.
- **Consequência:** menos ruído visual e de movimento, alinhado ao conceito de bancada
  de precisão.

## ADR-007: número oficial único

- **Status:** aceito.
- **Contexto:** a arte da logo imprime `(91) 98524-2860`, que não é número de
  atendimento.
- **Decisão:** o único contato é `(91) 99345-5018`, com WhatsApp em
  `https://wa.me/5591993455018` e ligação em `tel:+5591993455018`.
- **Consequência:** o número da logo nunca vira link ou copy de contato.

## ADR-008: sem analytics/cookies nesta etapa

- **Status:** aceito.
- **Contexto:** privacidade e LGPD; não há necessidade de medição para a entrega atual.
- **Decisão:** nenhum cookie, analytics ou rastreamento. A ficha de atendimento não
  envia dados a servidor; o contato só começa quando o visitante clica em WhatsApp ou
  ligação.
- **Consequência:** se analytics entrar no futuro, será ferramenta privacy-friendly com
  aviso/consentimento e novo registro aqui.

## 2026-12-06 — Brand site
- Arquitetura híbrida: home vitrine + `troca-de-vidro.html`.
- Direção "Ateliê de precisão".
- Claim pública limitada a Barcarena: "A única assistência de Barcarena que troca só o vidro".
- M1 dev-complete com mocks etiquetados; M2 publicável só com conteúdo real.
- Mensagem glass: "Olá! Vim pelo site da TechCell. Meu vidro trincou, mas a tela funciona. Modelo: ___. Posso mandar uma foto?"
- Depoimentos/foto de loja fora da v1.
