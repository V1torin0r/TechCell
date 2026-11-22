# TechCell — Landing Page Design Document

- **Date:** 2026-11-22
- **Status:** approved by the partner in chat (2026-11-22); updated after the builder check
- **Repo root:** `C:\Users\Kauã\Desktop\dev\Techcell`
- **Domain:** software / landing page for a small cell-phone repair shop

## Intent and why

A TechCell é uma pequena assistência técnica de celulares em Barcarena/PA. Hoje os clientes chegam por indicação, WhatsApp e redes sociais; o contato depende de uma imagem de divulgação com o número de WhatsApp. A landing page não resolve uma falta de clientes: ela eleva a percepção de confiabilidade e profissionalismo. É a versão digital da indicação de boca em boca, e um canal de primeiro contato na busca local.

Why now: a empresa quer ser encontrada por quem digita "assistência de celular em Barcarena" e quer passar, no primeiro contato, o profissionalismo que hoje depende da conversa no WhatsApp.

## Audience

Quem está com o celular com problema e chega por:

- Redes sociais (Facebook, Instagram, WhatsApp) — link real disponível apenas para Instagram
- Indicação de outro cliente (cidade pequena)
- Busca local no Google ("assistência de celular em Barcarena")
- Imagem de divulgação com o número de WhatsApp

## Goals

1. Ser encontrada na busca local (SEO local para Barcarena/PA).
2. Passar confiança nos primeiros segundos (identidade TechCell, tom direto).
3. Ser canal de primeiro contato: levar ao WhatsApp com o menor atrito possível.
4. Apresentar o portfólio completo de serviços + venda de acessórios.
5. Interface bonita e atual.

## Non-goals

- Não prometer volume de vendas; o sucesso não se mede só por "mais clientes".
- Não virar e-commerce com carrinho: produtos fazem parte do atendimento, não uma loja separada.
- Não decidir domínio nem hospedagem nesta etapa (decisão do cliente, futura).
- Não inventar material visual (fotos) sem direção aprovada.
- Não embutir mapa nem avaliações do Google: ainda não existe Perfil da Empresa no Google.

## Anti-goals (what would make this a failure)

- Falta de identidade: visual genérico de template, sem o verde-lima e o tom direto da marca.
- Falta de objetividade: informações difíceis de achar, texto inflado, contato escondido.
- Número de WhatsApp errado ou link que não funciona.
- Página com cara antiga, que contradiga a mensagem de profissionalismo.
- Site que não fala a língua de quem está com o problema (jargão demais).

## Facts (dados categóricos)

- Nome: TechCell
- Tagline da logo: Manutenção técnica em celulares
- Endereço: R. Olímpio Rodrigues, 943 - Barcarena, PA - CEP 68445-000
- Horário: Segunda a sábado, 8h às 18h
- **Número oficial de atendimento (único): (91) 99345-5018** — WhatsApp e ligação. O `(91) 98524-2860` da arte da logo não é número de atendimento e não ganha botão cliqueável.
- Atende: Android e iPhone (a logo mostra ambos)
- Serviços — seis frentes, todas oferecidas de fato:
  1. Tela e estética (troca de tela, apenas vidro, tampa traseira/carcaça)
  2. Energia e carregamento (bateria, conector, indução)
  3. Áudio, câmera e sensores (câmeras, alto-falantes/microfones, botões/flex)
  4. Placa-mãe (desoxidação, microssoldagem)
  5. Software (sistema, vírus, backup/transferência)
  6. Complementares e preventivos (limpeza, películas, laudo técnico)
- Venda de produtos: acessórios (capas, cabos, carregadores homologados), películas
- Fatos de confiança (todos reais, informados pelo cliente):
  - Garantia no serviço (sem prazo especificado — não inventar prazo)
  - Orçamento e diagnóstico gratuitos
  - Pagamento: dinheiro, Pix, cartões de débito e crédito
  - Mais de 3 anos no mercado
  - Muitos clientes fiéis (sem depoimentos reais disponíveis)
- Instagram: `https://www.instagram.com/techcell_ofc1/`
- Perfil no Google Meu Negócio: **não existe ainda**; o cliente vai criar com urgência (fora do escopo da página)
- Assets: `Logo_TechCell.png` (original) e `Logo_TechCell-removebg-preview.png` (fundo transparente)
- Lista de serviços de referência: `servi_os_de_assist_ncia_t_cnica_de_celulares.md`

## Decisions (theirs)

- Manter as cores da logo: verde-lima, branco, preto, cinza. `#0D4715` descartado.
- Tom de voz: resolve sem enrolação, preço justo, assistência confiante.
- Portfólio completo visível.
- Domínio e hospedagem ficam para o futuro.
- Interface bonita e atual.
- Número oficial único: (91) 99345-5018.
- Usar a logo com fundo removido.
- Incluir os fatos de confiança acima e depoimentos — o cliente autorizou explicitamente a redação de textos de depoimento para agregar valor.

## Decisions (mine — flagged, open to correction)

- Site estático HTML/CSS/JS simples, sem dependência de plataforma ou assinatura; portátil para qualquer hospedagem.
- Serviços agrupados em poucas categorias escanáveis, dizendo o que cada um resolve.
- Botões clicáveis: WhatsApp via `wa.me` e ligação via `tel:` — **ambos** apontando para `(91) 99345-5018`.
- Textos editoriais escritos a partir do que o cliente contou.
- Depoimentos serão escritos como textos ilustrativos e marcados no código como `PLACEHOLDER` (comentário HTML + aviso no README), para serem substituídos por falas reais antes da publicação. Isso cumpre o pedido do cliente sem passar prova social fabricada como verdadeira.
- Garantia aparece sem prazo (o cliente não informou prazo).
- Sem material de fotos: nenhuma foto inventada; a identidade vem da logo, da tipografia e dos ícones.
- Link para busca no Google Maps no endereço (sem embed, sem avaliações).
- Favicon recortado da logo transparente.

## What's left to the builder

- Estrutura de seções e layout responsivo.
- Acessibilidade básica (contraste, foco, textos alternativos, alvo de toque).
- SEO local: title, meta description, palavras-chave "assistência de celular em Barcarena", dados estruturados.
- Textos finais e CTA, incluindo a faixa de fatos de confiança e os depoimentos ilustrativos.
- Verificação (links, responsividade, teclado, leitura) antes de publicar.
- Publicação (hospedagem a decidir pelo cliente), criação do Perfil no Google Meu Negócio e substituição dos depoimentos por reais.
