# TechCell — Site de Marca (Home + Troca de Vidro)

- **Data:** 2026-12-06
- **Status:** rascunho para revisão do parceiro e do builder check
- **Repositório:** `TechCell`
- **Escopo:** evolução da landing atual para uma presença web de marca em duas páginas: `index.html` (home) e `troca-de-vidro.html` (página do diferencial exclusivo)
- **Base:** o trabalho existente é mantido e evoluído; não é um recomeço

---

## 1. Intenção e por quê

A TechCell é uma assistência técnica de celulares em Barcarena/PA. Hoje o site é uma landing page funcional, com boa conversão para WhatsApp, mas ainda comunica pouco a marca. O cliente quer que o site seja a **presença web oficial da empresa**: uma marca bem posicionada, com visual atual e moderno, que atraia o olhar, explique o que a TechCell faz, como faz bem, por que o preço é justo e por que o serviço é seguro e profissional.

O diferencial central é real e verificável na técnica: a TechCell é a única assistência de Barcarena que faz **troca só do vidro**, sem substituir o módulo inteiro (display + touch). Isso reduz o custo e preserva peças originais do aparelho. O site precisa ensinar isso, não apenas anunciar.

Por que agora: a empresa quer sair de "uma landing que existe" para "uma marca que inspira confiança antes do primeiro contato", e quer uma página própria para o serviço que ninguém mais em Barcarena oferece.

## 2. Público

Pessoas em Barcarena/PA com celular quebrado, lento ou com defeito — Android ou iPhone — que chegam por:

- busca local no Google ("assistência de celular em Barcarena");
- Instagram/Facebook;
- WhatsApp e indicação de vizinhos/clientes;
- imagem de divulgação compartilhada.

A maioria chega pelo celular, com pressa, sem vocabulário técnico e com medo de pagar caro ou de o aparelho piorar.

## 3. Objetivos

1. **Posicionar a marca**: a TechCell deve parecer a assistência mais confiável e tecnicamente capaz de Barcarena.
2. **Explicar o diferencial**: troca só do vidro, sem trocar o módulo, com peças originais preservadas.
3. **Comunicar preço justo e qualidade** como consequência técnica, não como slogan.
4. **Transmitir segurança e profissionalismo**: diagnóstico e orçamento gratuitos, garantia, laudo quando necessário, pagamento facilitado, mais de 3 anos em Barcarena.
5. **Levar ao WhatsApp** com o menor atrito possível, com mensagem pré-preenchida e específica por intenção.
6. **Ser encontrada** para "assistência de celular em Barcarena" e "troca de vidro de celular em Barcarena".
7. **Manter o que já funciona**: o painel vivo, a tipografia, o lima, os fatos reais e a portabilidade estática.

## 4. Não-objetivos

- Não é e-commerce: sem carrinho, checkout, cupom ou preço publicado como tabela.
- Não é blog nem CMS nesta etapa.
- Não publica depoimentos, fotos ou números inventados como se fossem reais.
- Não embute mapa nem avaliações do Google: o Perfil da Empresa ainda não existe.
- Não decide domínio nem hospedagem; o site continua portátil.
- Não adiciona analytics, cookies ou rastreamento nesta etapa.
- Não troca a logo, as cores da marca nem o número oficial.

## 5. Anti-objetivos (o que seria fracasso)

- Visual genérico de template de assistência técnica.
- Exclusividade anunciada de forma que o visitante desconfie ou que não se sustente.
- "Melhor preço" e "melhor qualidade" como adjetivos vazios, sem prova.
- Página pesada, lenta ou quebrada no celular.
- Conteúdo mockado indo ao ar como fato.
- Duas páginas com linguagens visuais diferentes e inconsistentes.
- Contato escondido ou link de WhatsApp errado.

## 6. Restrições obrigatórias

- HTML5 estático + CSS3 + módulos ES nativos. Sem framework, bundler, CDN, backend, banco ou dependência npm de runtime; sem build.
- pt-BR em toda a copy voltada ao cliente.
- Um único número oficial de atendimento: **(91) 99345-5018**, para WhatsApp e ligação. O número da arte da logo, `(91) 98524-2860`, nunca vira contato clicável.
- Endereço: **Jerônimo Pimentel, 1215 - Barcarena, PA - CEP 67400-212**.
- Horário: **Segunda a sábado, 8h às 18h**.
- Paleta fixa: lima `#75DD02`, tinta `#0C1014`, branco, cinza grafite `#666666`, linha `#D9D9D9`, papel esverdeado `#F7F8F5`. `#0D4715` descartado.
- Lima é luz/identidade/ação, nunca texto de parágrafo sobre branco (falha AA).
- Mobile-first: funciona em 360px sem rolagem horizontal; alvos de toque ≥44px.
- WCAG AA, foco visível, navegação por teclado, link de pular, marcos semânticos.
- Conteúdo utilizável sem JavaScript; scripts são aprimoramento progressivo.
- Sem fotografia inventada; a identidade vem da logo, tipografia, gráficos e ilustrações declaradas.
- Sem depoimentos sem autorização expressa.
- Sem prazo de garantia inventado; sem preço de tabela; sem contagem de clientes.

## 7. Fatos reais confirmados

| Fato | Valor |
| --- | --- |
| Nome | TechCell |
| Assinatura da logo | Manutenção técnica em celulares |
| Endereço | Jerônimo Pimentel, 1215 - Barcarena, PA - CEP 67400-212 |
| Horário | Segunda a sábado, 8h às 18h |
| WhatsApp e ligação | (91) 99345-5018 |
| Instagram | https://www.instagram.com/techcell_ofc1/ |
| Tempo de mercado | Mais de 3 anos em Barcarena |
| Diagnóstico e orçamento | Gratuitos |
| Garantia | Existe; prazo não informado |
| Pagamento | Dinheiro, Pix, cartões de débito e crédito |
| Atende | Android e iPhone |
| Serviços | Seis frentes reais (ver seção 11) |
| Acessórios | Capas, cabos, carregadores homologados e películas |
| Perfil no Google | Ainda não existe |
| Domínio e hospedagem | Ainda não decididos |

## 8. O diferencial: troca só do vidro

Confirmado pelo cliente:

- O cliente confirma que a TechCell é a única assistência da região que realiza a troca apenas do vidro. A copy publicada limita a afirmação a **Barcarena**, por ser mais defensável.
- O serviço **não exige a troca do módulo** (display + touch), como fazem as demais assistências.
- Por isso, sai mais barato e é mais seguro: as peças originais do aparelho são preservadas.
- A indicação é para vidro trincado com display e touch funcionando. Se o módulo estiver comprometido, a troca de tela continua sendo a solução — e a TechCell também faz.

**Como comunicar sem parecer exagero:**

- Home: "A única assistência de Barcarena que troca só o vidro." + explicação curta + link para a página.
- Página: comparativo "troca de tela (módulo inteiro)" × "troca só do vidro (TechCell)", com custo, peças preservadas e risco.
- Copy de consequência: "Menos peças trocadas, menos custo. Display e touch originais preservados, mais segurança."
- Evitar "melhor preço" e "melhor qualidade" como adjetivos soltos. O comparativo prova os dois.

**Decisão do cliente (2026-12-06):** publicar a versão forte, limitada a **Barcarena**: "A única assistência de Barcarena que troca só o vidro." O escopo municipal é mais defensável do que "região". O cliente deve guardar a evidência que sustenta a afirmação; isso não bloqueia o M1, mas é necessário para defesa futura. Não usar "única do Brasil", "melhor do estado" ou variações não confirmadas.

## 9. Abordagens consideradas

### 9.1 Arquitetura

| Opção | Descrição | Prós | Contras |
| --- | --- | --- | --- |
| A. Página única ampliada | Mantém só `index.html` e adiciona a seção de vidro | Rápido, barato, mínimo de manutenção | A exclusividade fica espremida; menos SEO por serviço |
| B. Site pequeno | Início + Troca de vidro + Serviços + Sobre/Contato | Presença de marca completa; SEO por serviço | Muito conteúdo para pouca informação real disponível |
| **C. Híbrido (escolhido)** | Home vira vitrine; troca de vidro ganha página própria | Força de marca + profundidade do diferencial; menos conteúdo que B; compartilhável | Duas páginas para manter; exige consistência de sistema |

**Escolha do cliente:** C.

### 9.2 Direção visual

| Opção | Descrição | Prós | Contras |
| --- | --- | --- | --- |
| **A. Ateliê de precisão (escolhida)** | Evolui o campo escuro, lima e monoespaçada para uma bancada de precisão: vidro macro, linhas de medida, tipografia grande e movimento-assinatura de vidro que se recompõe. Home = bancada iluminada; página de vidro = dossiê técnico em papel claro, dentro do mesmo sistema. | Mantém a identidade aprovada; é distinta de template; conecta visualmente ao diferencial; funciona sem fotos | Exige disciplina para não ficar fria ou industrial demais; a animação precisa ser contida |
| B. Casa premium clara | Off-white, verde profundo, muito espaço, tom editorial e fotográfico | Sofisticada e calma | Sem fotos reais perde impacto; abandona a identidade atual |
| C. Editorial de impacto | Tipografia enorme, blocos de cor, movimento forte | Chama atenção rápido | Envelhece mais; pode soar "agência" e não "assistência de confiança" |

**Escolha do cliente:** A.

### 9.3 Stack de movimento

| Opção | Descrição | Prós | Contras |
| --- | --- | --- | --- |
| **A. Nativo primeiro (escolhida)** | CSS scroll-driven animations, View Transitions, SVG/Canvas, IntersectionObserver, Web Animations | Zero dependência; rápido; mantém a portabilidade | Alguns efeitos exigem fallback e teste por navegador |
| B. Nativo + micro-biblioteca vendorizada | Ex.: Lenis (~3 KB) para scroll suave | Movimento premium com pouco peso | Adiciona dependência local, licença e manutenção |
| C. Build step | Vite/Astro + GSAP/Tailwind | Poder e componentização | Quebra a promessa de site estático sem build; overkill para o porte |

**Decisão minha, aberta a correção:** A. Se um efeito específico não puder ser feito com qualidade nativa, a única exceção considerada é vendorizar uma micro-biblioteca local, sem CDN. A decisão final fica registrada em `docs/DECISIONS.md`.

## 10. Decisões

### 10.1 Do cliente

- O site é a presença web da empresa, com marca bem posicionada, visual atual e moderno.
- Comunicar o que faz, como faz, preço justo/qualidade e a exclusividade da troca só do vidro.
- Transmitir segurança e profissionalismo.
- Arquitetura C: home + página própria de troca de vidro.
- Direção visual A: Ateliê de precisão.
- Construir as seções planejadas com dados mocados, já que ainda não há conteúdo real.
- Manter o que já existe e funciona.
- Publicar a exclusividade como "a única assistência de Barcarena que troca só o vidro".
- pt-BR.

### 10.2 Minhas (marcadas, abertas a correção)

- **Página em `troca-de-vidro.html` na raiz**, não em pasta. Mais portátil entre hospedagens estáticas e evita caminhos relativos frágeis. Uma hospedagem futura pode reescrever para `/troca-de-vidro/`.
- **Um CSS compartilhado** (`assets/css/styles.css`) com seções comentadas por página, para manter tokens e componentes únicos.
- **JS compartilhado** (`assets/js/main.js`) para header, menu, ticket e barra fixa; `assets/js/glass.js` apenas para a animação-assinatura da página de vidro.
- **Copy real onde há fato; mock só onde falta prova.** Fotos, antes/depois e depoimentos são mock e ficam bloqueados para publicação até serem reais/autorizados.
- **Sem carrossel infinito.** A tira rolante atual sai; entra um trilho de medida que avança com o scroll. Isso remove o único aviso do detector e combina com "precisão".
- **O ticket do hero vira "ficha de atendimento"**, mantendo o comportamento de bloquear envio vazio e compor a mensagem. A metáfora de "senha" permanece apenas como numeração 01–06 das frentes.
- **A página de vidro reutiliza a ficha de atendimento em versão compacta**: um campo de modelo, o problema pré-definido ("vidro trincado, tela funcionando"), preview da mensagem e o mesmo bloqueio de envio vazio. A mensagem padrão é: "Olá! Vim pelo site da TechCell. Meu vidro trincou, mas a tela funciona. Modelo: ___. Posso mandar uma foto?" O cliente pode ajustar o texto depois; não é bloqueante.
- **Sem analytics e sem cookies** nesta etapa. Se entrar depois, será ferramenta privacy-friendly com consentimento.
- **Sem webfont.** Mantém o stack de sistema; a identidade vem da escala, do monoespaçado e dos gráficos.
- **Sem preço absoluto.** O comparativo fala em "menos custo que trocar o módulo", não em valor fixo.

## 11. Arquitetura de informação

### 11.1 Home (`index.html`)

Ordem e intenção de cada seção:

1. **Header** — logo em chip de papel, wordmark TechCell, status "Seg–Sáb · 8h às 18h", navegação e CTA "Falar no WhatsApp".
2. **Hero** — H1 de SEO local ("Assistência de celular em Barcarena"), lead de marca, prova rápida (3+ anos, garantia, orçamento grátis) e **ficha de atendimento** com modelo/problema, preview da mensagem e ação lime.
3. **Destaque de vidro** — faixa de marca: "A única assistência de Barcarena que troca só o vidro." + explicação em uma frase + link "Entenda a troca de vidro".
4. **Seis frentes** — 01 Tela e estética; 02 Energia e carregamento; 03 Áudio, câmera e sensores; 04 Placa-mãe; 05 Software; 06 Complementares e preventivos. Cada uma com descrição curta e real.
5. **Como funciona** — quatro passos: você conta o problema → diagnóstico e orçamento gratuitos → você autoriza → reparo com garantia.
6. **Por que a TechCell** — preço justo como consequência, peças originais preservadas, segurança, pagamento, mais de 3 anos.
7. **Prova verificável** — endereço, horário, telefone, tempo de mercado e Instagram. Sem depoimento inventado.
8. **Acessórios** — capas, cabos, carregadores homologados e películas, com CTA de dúvida.
9. **Contato** — endereço, horário, WhatsApp e ligação, com CTA final.
10. **Footer** — assinatura da marca, Instagram, volta ao topo.

A home mantém a barra fixa de WhatsApp no celular, mas ela continua escondendo-se enquanto a ficha está visível.

### 11.2 Página de troca de vidro (`troca-de-vidro.html`)

1. **Header compartilhado** — mesma marca, navegação com "Início", "Serviços", "Troca de vidro", "Contato" e CTA.
2. **Hero** — H1 "Troca de vidro em Barcarena" + display "Seu vidro trincou. A tela continua sua." + lead curto + **ficha compacta** (modelo + problema pré-definido + preview + ação), com o mesmo guarda de envio vazio da home.
3. **Comparativo** — duas colunas: "Troca de tela (módulo inteiro)" × "Troca só do vidro (TechCell)". Custo, peças preservadas, originalidade e risco. Em mobile, empilhado com rótulos claros.
4. **Quando vale a pena** — checklist: vidro trincado, display funcionando, touch funcionando. E o contraponto honesto: se o módulo estiver comprometido, a troca de tela é a solução.
5. **Como é feito** — cinco passos: avaliação → orçamento gratuito → autorização → troca do vidro → testes e garantia.
6. **O que você mantém** — display original, touch original, qualidade de fábrica, menos peças descartadas.
7. **Segurança e profissionalismo** — garantia, laudo quando necessário, orçamento antes de autorizar, pagamento facilitado, mais de 3 anos.
8. **Antes e depois** — galeria ilustrativa com placeholders marcados como mock; substituível por fotos reais autorizadas.
9. **Perguntas frequentes** — `details/summary` nativo, com respostas honestas (sem prazo ou preço inventados).
10. **CTA final** — "Meu vidro trincou, a tela funciona" + WhatsApp + ligação; o link usa a mesma mensagem composta da ficha.
11. **Footer compartilhado**.

### 11.3 Navegação e links

- Home: `Início`, `Serviços`, `Troca de vidro`, `Prova`, `Contato`.
- Página de vidro: `Início`, `Serviços` (link para `index.html#servicos`), `Troca de vidro` (atual), `Contato`.
- Todos os links internos funcionam sem JavaScript.
- O link "Troca de vidro" aparece no header, no destaque da home e no rodapé.

## 12. Sistema visual — Ateliê de precisão

### 12.1 Conceito

O site é a bancada de precisão onde o celular é aberto, medido e restaurado. O vidro é o material da marca: linhas finas, bordas, reflexos contidos, medidas. A home é a **bancada iluminada** (campo escuro); a página de vidro é o **dossiê técnico** (papel claro). Mesmo sistema, duas superfícies.

### 12.2 Cor

- Tinta `#0C1014`: campo da home, header, faixas de garantia, footer.
- Lima `#75DD02`: luz emitida — palavra destacada, numeração, ação primária, fio de 3px, foco em superfície escura. ≤10% do viewport.
- Branco `#FFFFFF`: dossiê da página de vidro, ficha de atendimento, leitura longa.
- Grafite `#666666`: prosa de apoio em papel.
- Linha `#D9D9D9`: fios de 1px, réguas, medidas.
- Papel esverdeado `#F7F8F5`: faixa de acessórios, mensagem de CTA bloqueada, fundo de comparativo.
- Nenhum gradiente decorativo. O "vidro" é desenhado com linhas, transparências e traços, não com glow.

### 12.3 Tipografia

- **Voz de leitura (readout):** monoespaçada do sistema para display, títulos de seção, números, labels, fatos e botões.
- **Voz de prosa:** sans do sistema para frases.
- Display: `clamp(2.25rem, 8vw, 4.5rem)`, peso 700, line-height 0.98, tracking −0.05em.
- Headline: `clamp(1.6rem, 4vw, 2.25rem)`, 700, 1.05.
- Título: 1.17rem, 700.
- Label/readout: 0.72–0.8rem, 700, uppercase, tracking 0.1em.
- Prosa: 1rem, 400, 1.55; 15px abaixo de 640px.
- Sem webfont e sem nova família.

### 12.4 Layout

- Largura máxima 70rem; prosa 48rem; hero lead 38rem.
- Seções com 4rem verticais e 1.25rem horizontais (3rem/1rem abaixo de 640px).
- Home em duas colunas a partir de 768px: copy à esquerda, ficha à direita.
- Página de vidro em coluna única com um sumário lateral fixo a partir de 1024px (opcional, sem JS).
- Comparativo em duas colunas no desktop e empilhado no mobile.
- Nada de card genérico com sombra; hierarquia por régua, escala e espaço.

### 12.5 Movimento

- **Assinatura:** um painel de vidro em SVG com trincas que se retraem conforme o scroll (ou na entrada), revelando o vidro inteiro. Na home, uma versão menor; na página de vidro, a peça central do hero.
- **Trilho de medida:** a linha de progresso das seções avança com o scroll; substitui a tira rolante infinita.
- **Reveals:** opacidade/translate curtos (≤200ms) e uma única vez; sem efeito em cada elemento.
- **Hover/focus:** cor apenas, 120ms.
- **`prefers-reduced-motion: reduce`:** tudo visível imediatamente, sem animação; o vidro já aparece inteiro.
- **Sem marquee, sem parallax pesado, sem loop infinito.**

### 12.6 Componentes

- **Header:** fundo tinta, fio lima de 3px, logo em chip branco, wordmark mono, status, nav e CTA lima.
- **Botão primário:** lima, texto tinta, 44px, raio 6px, label mono uppercase.
- **Botão secundário:** transparente com borda branca em superfície escura; tinta com borda tinta em papel.
- **Ficha de atendimento:** painel branco sobre a tinta, régua de LED no topo, dois campos, preview, erro inline, ação lime e link de ligação.
- **Linha de serviço:** numeral lima, nome mono, descrição em prosa e chevron CSS.
- **Ledger de prova:** lista com fios de 1px, sem cards.
- **Comparativo:** duas colunas com cabeçalho mono, linhas de critério e marcação de "preservado" / "substituído".
- **FAQ:** `details/summary` com fio de 1px e indicador +/− em CSS.
- **Barra fixa mobile:** branca, fio lima de 3px, botão tinta; esconde enquanto a ficha está visível.

## 13. Conteúdo e política de mock

### 13.1 Princípio

**Copy real onde existe fato. Mock apenas onde falta prova.** O site não inventa endereço, telefone, horário, serviços, garantia, prazo, preço ou depoimento. O que for mock fica marcado no HTML com `data-mock="<id>"` e listado em `content/mocks.json`; a publicação é bloqueada enquanto houver mock.

### 13.2 O que é real

- Todos os fatos da seção 7.
- As seis frentes de serviço e suas descrições.
- O diferencial da troca só do vidro, confirmado pelo cliente.
- Os passos de atendimento (diagnóstico, orçamento, autorização, garantia).
- As respostas de FAQ que não dependem de número inventado.

### 13.3 O que é mock (bloqueado para publicação)

| ID | Onde | O que é | Substituir por |
| --- | --- | --- | --- |
| `glass-before-after-01` | Página de vidro | Antes/depois ilustrativo | Foto real autorizada |
| `glass-before-after-02` | Página de vidro | Antes/depois ilustrativo | Foto real autorizada |

**Fora da v1:** depoimentos e foto da loja não entram nesta entrega. Eles só entram quando houver material real e autorização, e nesse momento ganham IDs próprios no manifesto. Isso evita prova social fabricada e reduz o risco de mock ir ao ar.

Regras:

- Todo mock tem etiqueta visível "exemplo" ou "conteúdo ilustrativo" enquanto estiver no ar em ambiente de desenvolvimento.
- Depoimentos mock não podem ser publicados nem usados como prova; a seção pode ser removida até haver falas reais.
- Fotos mock são placeholders gráficos (SVG/CSS), não imagens de banco.
- `npm run release:check` falha se qualquer `data-mock` continuar no HTML.

### 13.4 O que falta (cliente)

- Fotos/vídeos reais da loja, bancada, processo e antes/depois.
- Depoimentos reais com autorização.
- Prazo de garantia (se quiser publicar).
- Tempo médio de reparo (se quiser publicar).
- Faixa de preço ou "a partir de" (opcional; não obrigatório).
- Lista de modelos com restrição (opcional).
- Domínio e hospedagem.
- Perfil da Empresa no Google.

## 14. Arquitetura técnica

### 14.1 Arquivos

```
index.html                     home
troca-de-vidro.html            página do diferencial
assets/css/styles.css          sistema visual compartilhado
assets/js/contact.js           construtores de links oficiais
assets/js/main.js              header, menu, ficha, barra fixa, reveal
assets/js/glass.js             animação-assinatura da página de vidro
assets/img/                    logo, favicon e gráficos SVG
scripts/dev-server.js          servidor local
scripts/check-mocks.js         auditoria de conteúdo mock
content/mocks.json             manifesto de mocks
tests/                         suíte node --test
docs/CONTENT.md                inventário real/mock/falta
docs/DECISIONS.md              registro de decisões
docs/superpowers/specs/        este documento
docs/superpowers/plans/        plano de implementação
.impeccable/surfaces/          contratos de superfície
AGENTS.md                      guia do harness para agentes
```

### 14.2 Roteamento e caminhos

- `troca-de-vidro.html` na raiz, com links relativos (`assets/...`, `index.html`).
- Funciona em qualquer hospedagem estática e em subdiretório (GitHub Pages de projeto).
- O servidor local já serve `.html` e diretórios; nenhuma configuração nova é necessária.
- `index.html` é a home; `troca-de-vidro.html` é a página do serviço.

### 14.3 CSS

- Um único `styles.css` com blocos comentados: tokens, base, layout, componentes, home, página de vidro, utilidades.
- Tokens existentes são preservados e estendidos, não renomeados sem necessidade.
- Nenhuma dependência externa, nenhum `@import`.
- Estados de foco, hover, active, disabled e reduced-motion fazem parte do sistema.

### 14.4 JavaScript

- `main.js`: menu mobile, ficha de atendimento (variante home e variante compacta da página de vidro), preview, bloqueio de envio vazio, feedback local de CTA, barra fixa inteligente, reveal.
- `glass.js`: animação do vidro (IntersectionObserver + SVG `stroke-dashoffset` ou CSS scroll-driven, com fallback estático).
- `contact.js`: única fonte dos links de WhatsApp/telefone.
- Sem JS, a navegação, os links de WhatsApp e o FAQ (`details`) continuam funcionando.
- Nenhum dado sai do navegador até o visitante clicar em um link de WhatsApp/telefone.

## 15. SEO e dados estruturados

### 15.1 Home

- `title`: "Assistência de Celular em Barcarena | TechCell"
- `meta description`: assistência técnica, troca de tela, bateria, placa, orçamento grátis, garantia, preço justo.
- H1: "Assistência de celular em Barcarena".
- JSON-LD `ElectronicsStore` mantido (nome, endereço, telefone, horário, área, Instagram). `url` entra quando o domínio for decidido.

### 15.2 Página de vidro

- `title`: "Troca de Vidro de Celular em Barcarena | TechCell"
- `meta description`: "Troca só do vidro, sem trocar o módulo. A única assistência de Barcarena que preserva o display e o touch originais. Orçamento grátis."
- H1: "Troca de vidro em Barcarena".
- JSON-LD `Service` com `name`, `serviceType`, `provider` (TechCell), `areaServed` (Barcarena) e `url` quando houver domínio. Sem `AggregateRating`, sem `offers` com preço inventado.
- FAQPage somente quando as respostas forem definitivas e reais; não publicar schema de FAQ com mock.

### 15.3 Links e compartilhamento

- Open Graph: `og:title`, `og:description`, `og:type`, `og:locale`, `og:site_name`; imagem usa a logo.
- Links internos: home → página de vidro (destaque, serviços, rodapé); página de vidro → home e WhatsApp.
- `robots.txt` e `sitemap.xml` ficam para quando o domínio existir; o site não depende deles para funcionar.
- Google Business Profile é ação do cliente, fora do código.

## 16. Acessibilidade

- WCAG AA em contraste, foco, rótulos e estrutura.
- Um H1 por página; hierarquia de headings sem saltos.
- Landmarks: header, nav, main, footer; link de pular.
- Foco visível: tinta em papel, lima em tinta; 3px com offset.
- Alvos de toque ≥44px.
- FAQ com `details/summary` nativo, operável por teclado.
- Comparativo com cabeçalhos de tabela ou lista de definição; não depender só de cor.
- Gráficos decorativos com `aria-hidden` ou `alt=""`; texto equivalente quando carregarem informação.
- `prefers-reduced-motion` respeitado em toda animação.
- Conteúdo e CTAs funcionam sem JavaScript.
- Textos em pt-BR; `lang="pt-BR"`.

## 17. Performance

- Zero requisições externas: sem webfont, CDN, analytics ou imagem remota.
- Gráficos em SVG/CSS; nenhuma imagem grande.
- JS em módulos, carregado no fim do body.
- CSS único, sem imports.
- Metas: Lighthouse Performance ≥95, Accessibility 100, Best Practices 100, SEO 100 (quando o domínio existir).
- Teste em 360px e em conexão lenta; a página deve ser legível antes do JS.

## 18. Privacidade e LGPD

- Sem cookies, analytics ou rastreamento nesta etapa.
- A ficha de atendimento não envia nada para servidor; os campos ficam no navegador e viram texto no link do WhatsApp.
- Nenhum dado é coletado até o visitante clicar em WhatsApp ou ligação.
- O WhatsApp é um serviço de terceiro; o contato é iniciado pelo visitante.
- Se analytics entrar no futuro, será ferramenta privacy-friendly com aviso/consentimento e registro em `docs/DECISIONS.md`.

## 19. Harness

O harness é o conjunto de arquivos e comandos que permite a qualquer agente ou pessoa planejar, construir e verificar sem perder contexto.

### 19.1 `AGENTS.md` (raiz)

- Resumo do projeto e restrições obrigatórias.
- Ordem de leitura: `PRODUCT.md` → `DESIGN.md` → `docs/CONTENT.md` → `docs/DECISIONS.md` → contrato de superfície.
- Comandos: `npm run dev`, `npm test`, `npm run check`, `npm run check:mocks`, `npm run release:check`.
- Política de conteúdo: real × mock; `data-mock`; proibição de publicar mock.
- Definição de pronto.
- Mapa de arquivos.
- Fatos oficiais e o número que nunca vira contato.

### 19.2 `docs/CONTENT.md`

Tabela única de conteúdo:

| ID | Página | Seção | Texto/fato | Status | Fonte | Observação |
| --- | --- | --- | --- | --- | --- | --- |

Status: `real`, `mock`, `falta`. Toda string mock do HTML tem ID correspondente em `content/mocks.json`.

### 19.3 `docs/DECISIONS.md`

Registro curto de decisões (ADR leve):

- ADR-001: arquitetura híbrida (home + página de vidro).
- ADR-002: direção visual Ateliê de precisão.
- ADR-003: stack nativo, sem build/CDN.
- ADR-004: política de mock e bloqueio de publicação.
- ADR-005: frase de exclusividade e limite da afirmação.
- ADR-006: remoção do marquee infinito.
- ADR-007: número oficial único.
- ADR-008: sem analytics/cookies nesta etapa.

### 19.4 Scripts

- `scripts/check-mocks.js`: lê `content/mocks.json`, varre os HTMLs, confere IDs, reporta mocks e órfãos; com `--fail-on-mock`, sai com erro se houver mock.
- `npm run check`: `node --test` + `node scripts/check-mocks.js`.
- `npm run release:check`: `node --test` + `node scripts/check-mocks.js --fail-on-mock`.
- O detector do Impeccable é opcional e local; se não existir, o check não falha.

### 19.5 Contratos de superfície

- `.impeccable/surfaces/index-html.md`: atualizar para a nova home (vitrine de marca).
- `.impeccable/surfaces/troca-de-vidro-html.md`: criar com escopo, público, tese, primeiro viewport e história.

### 19.6 Fluxo de trabalho

1. Brainstorm e design doc (este documento).
2. Aprovação do parceiro.
3. `writing-plans` para o plano de implementação.
4. Execução por tarefas com TDD.
5. Verificação: testes, mocks, detector, capturas 360/768/1440, teclado, reduced motion, sem JS.
6. Fechamento: atualizar docs, commit e push.

### 19.7 Definição de pronto

- As duas páginas existem e funcionam sem JS.
- Todos os fatos reais permanecem corretos.
- Nenhum mock não marcado; no M1, `release:check` lista exatamente o que falta; no M2, passa.
- `npm test` e `npm run check` verdes.
- 360px sem rolagem horizontal; 44px de alvo.
- Foco, teclado, contraste e reduced motion verificados.
- Sem requisições externas.
- `DESIGN.md`, `docs/CONTENT.md`, `docs/DECISIONS.md` e contratos de superfície atualizados.

### 19.8 Marcos de aceitação

- **M1 — Dev-complete (entrega desta rodada):** as duas páginas existem com copy real e mocks etiquetados; `npm test` e `npm run check` passam; `npm run release:check` **falha de propósito** e lista exatamente os mocks pendentes. O site é navegável e revisável, mas não publicável.
- **M2 — Publicável:** todos os mocks foram substituídos por material real ou removidos; `npm run release:check` passa; domínio e Perfil no Google foram decididos. Só então a publicação acontece.

A aprovação deste documento cobre M1. M2 depende de conteúdo do cliente.

## 20. Estratégia de testes

- **Fatos:** telefone, endereço, horário, serviços, pagamentos e Instagram intactos.
- **Home:** seções, H1, CTA, ficha, bloqueio de envio vazio, barra fixa, nav.
- **Página de vidro:** existe, título/meta, H1, comparativo, passos, FAQ, ficha compacta, CTA com mensagem específica, link de volta.
- **Links:** todo CTA de WhatsApp usa o construtor único; todo `tel:` aponta para o número oficial.
- **Mock:** todo `data-mock` tem ID no manifesto; `release:check` falha com mock.
- **Acessibilidade:** landmarks, headings, labels, foco, reduced motion, no-JS.
- **Responsivo:** 360px, 768px, 1440px; sem overflow.
- **SEO:** titles, metas, JSON-LD válido, links internos.
- **Performance:** nenhuma URL externa em HTML/CSS/JS.
- **Servidor:** `npm run dev` serve as duas páginas.

## 21. Riscos e mitigações

| Risco | Impacto | Mitigação |
| --- | --- | --- |
| "Única de Barcarena" não se sustentar | Perda de confiança / questionamento | Copy limitada à cidade, confirmação do cliente registrada, foco na técnica e no comparativo; evidência guardada pelo cliente |
| Mock ir ao ar como fato | Dano à marca | `data-mock` + manifesto + `release:check` + checklist |
| Visual frio/industrial demais | Não parecer acolhedor | Prosa clara, espaço, foco no benefício; página de vidro em papel claro |
| Animação do vidro pesar | Performance / acessibilidade | SVG leve, sem loop, fallback estático, reduced motion |
| Duas páginas divergirem | Inconsistência | Tokens e componentes únicos; contratos de superfície; testes |
| Falta de fotos | Site genérico | Tipografia forte, comparativo visual, ilustrações declaradas |
| Cliente não substituir mocks | Publicação incompleta | `release:check` bloqueia; `docs/CONTENT.md` lista o que falta |
| Hospedagem em subdiretório | Links quebrados | Caminhos relativos, testados no servidor local |

## 22. Itens abertos (cliente)

1. Guardar a evidência que sustenta "única de Barcarena" (não bloqueia o M1; necessário para defesa futura).
2. Fotos/vídeos reais (loja, bancada, processo, antes/depois).
3. Depoimentos reais com autorização.
4. Prazo de garantia, se quiser publicar.
5. Tempo médio de reparo, se quiser publicar.
6. Faixa de preço ou "a partir de", se quiser publicar.
7. Modelos com restrição, se houver.
8. Domínio e hospedagem.
9. Perfil da Empresa no Google.
10. Ajuste opcional do texto da mensagem de WhatsApp da página de vidro (a versão da ficha é o padrão).

## 23. O que fica com o builder

- Estrutura HTML final das duas páginas e componentes.
- Layout responsivo e refinamento visual dentro da direção A.
- Implementação da animação do vidro e do trilho de medida.
- Copy final a partir dos fatos e dos mocks marcados.
- Testes, script de mocks, `AGENTS.md`, `CONTENT.md`, `DECISIONS.md`.
- Atualização de `DESIGN.md`, `.impeccable/design.json` e contratos de superfície.
- Capturas e verificação de acessibilidade/performance.
- Plano de implementação em `docs/superpowers/plans/`.

## 24. Aprovação

Este documento precisa de aprovação explícita do parceiro antes de qualquer implementação. A aprovação cobre: arquitetura híbrida, direção visual A, política de mock, stack nativo e o mapa de seções. A aprovação cobre o marco **M1 (dev-complete com mocks etiquetados)**, não a publicação. Depois da aprovação, o próximo passo é o plano de implementação (`writing-plans`), não o código.
