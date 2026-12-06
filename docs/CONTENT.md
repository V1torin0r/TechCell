# Conteúdo — inventário real / mock / falta

Fonte única de verdade sobre o que é fato confirmado, o que é placeholder e o que
ainda depende do cliente. Toda string mock no HTML tem um ID correspondente em
`content/mocks.json`.

## Legenda de status

| Status | Significado |
| --- | --- |
| `real` | Fato confirmado pelo cliente; pode ser publicado. |
| `mock` | Placeholder marcado com `data-mock="<id>"`; bloqueia a publicação até ser substituído. |
| `falta` | Material ainda não fornecido pelo cliente; não inventar. |

## Inventário

| ID | Página | Seção | Texto/fato | Status | Fonte | Observação |
| --- | --- | --- | --- | --- | --- | --- |
| `brand-name` | Ambas | Marca | TechCell | `real` | Cliente / `PRODUCT.md` | Nome oficial. |
| `brand-tagline` | Ambas | Marca | Manutenção técnica em celulares | `real` | Logo / `PRODUCT.md` | Assinatura da logo. |
| `address` | Ambas | Contato | Jerônimo Pimentel, 1215 - Barcarena, PA - CEP 67400-212 | `real` | Cliente / `PRODUCT.md` | Endereço físico confirmado. |
| `hours` | Ambas | Contato | Segunda a sábado, 8h às 18h | `real` | Cliente / `PRODUCT.md` | Horário de atendimento. |
| `phone` | Ambas | Contato | (91) 99345-5018 | `real` | Cliente / `PRODUCT.md` | Único número oficial; WhatsApp `https://wa.me/5591993455018` e ligação `tel:+5591993455018`. |
| `instagram` | Ambas | Contato | https://www.instagram.com/techcell_ofc1/ | `real` | Cliente / `PRODUCT.md` | Perfil oficial. |
| `tenure` | Home | Prova | Mais de 3 anos em Barcarena | `real` | Cliente / `PRODUCT.md` | Fato verificável. |
| `free-quote` | Home | Como funciona | Diagnóstico e orçamento gratuitos | `real` | Cliente / `PRODUCT.md` | Sem promessa de prazo. |
| `warranty` | Ambas | Confiança | Garantia no serviço | `real` | Cliente / `PRODUCT.md` | Prazo não informado; não inventar. |
| `payments` | Home | Por que a TechCell | Dinheiro, Pix, cartões de débito e crédito | `real` | Cliente / `PRODUCT.md` | Formas de pagamento confirmadas. |
| `devices` | Ambas | Serviços | Android e iPhone | `real` | Cliente / `PRODUCT.md` | Cobertura de atendimento. |
| `services` | Home | Seis frentes | Tela e estética; energia e carregamento; áudio, câmera e sensores; placa-mãe; software; complementares e preventivos | `real` | Cliente / `servi_os_de_assist_ncia_t_cnica_de_celulares.md` | Seis frentes reais com sub-serviços. |
| `accessories` | Home | Serviços | Capas, cabos, carregadores homologados e películas | `real` | Cliente / `PRODUCT.md` | Parte do serviço; sem carrinho. |
| `glass-claim` | Home | Destaque de vidro | A única assistência de Barcarena que troca só o vidro. | `real` | Cliente / spec §8 | Afirmação limitada a Barcarena; versão forte aprovada em 2026-12-06. |
| `glass-process` | Página de vidro | Diferencial | Troca só do vidro, sem trocar o módulo; preserva display e touch originais | `real` | Cliente / spec §8 | Explicar custo e segurança como consequência. |
| `glass-before-after-01` | Página de vidro | Antes/depois | Antes/depois ilustrativo (placeholder SVG/CSS com selo "Exemplo ilustrativo") | `mock` | Placeholder do projeto | Substituir por foto real autorizada. Adicionar ao manifesto quando a página de vidro for criada. |
| `glass-before-after-02` | Página de vidro | Antes/depois | Antes/depois ilustrativo (placeholder SVG/CSS com selo "Exemplo ilustrativo") | `mock` | Placeholder do projeto | Substituir por foto real autorizada. Adicionar ao manifesto quando a página de vidro for criada. |
| `missing-shop-media` | Ambas | Prova | Fotos e vídeos reais da loja, bancada, processo e antes/depois | `falta` | Spec §13.4 | Depende do cliente. |
| `missing-testimonials` | Home | Prova | Depoimentos reais com autorização | `falta` | Spec §13.4 | Fora da v1; não fabricar. |
| `missing-warranty-term` | Ambas | Confiança | Prazo de garantia | `falta` | Spec §13.4 | Só publicar se o cliente informar. |
| `missing-repair-time` | Ambas | Serviços | Tempo médio de reparo | `falta` | Spec §13.4 | Só publicar se o cliente informar. |
| `missing-price-range` | Home | Serviços | Faixa de preço ou "a partir de" | `falta` | Spec §13.4 | Opcional; não obrigatório. |
| `missing-restricted-models` | Página de vidro | Serviços | Lista de modelos com restrição | `falta` | Spec §13.4 | Opcional. |
| `missing-domain` | Ambas | Publicação | Domínio e hospedagem | `falta` | Spec §13.4 | Decisão do cliente; o site é portátil. |
| `missing-google-profile` | Ambas | Publicação | Perfil da Empresa no Google | `falta` | Spec §13.4 | Ação do cliente; não há mapa nem avaliações embutidos. |

## Regras

- Nenhum item `mock` pode ir ao ar: `npm run release:check` falha enquanto houver
  `data-mock` no HTML.
- Todo `data-mock` novo precisa de uma entrada em `content/mocks.json` e de uma linha
  nesta tabela.
- Itens `falta` não viram copy inventada; entram quando o cliente fornecer o material.
- O número impresso na logo, `(91) 98524-2860`, não é fato de contato e não aparece aqui
  como canal.

## Mocks ativos (M1)

| ID | Página | Tipo | Status | Substituir por |
| --- | --- | --- | --- | --- |
| `glass-before-after-01` | `troca-de-vidro.html` | image (SVG ilustrativo) | mock | Foto real autorizada antes/depois |
| `glass-before-after-02` | `troca-de-vidro.html` | image (SVG ilustrativo) | mock | Foto real autorizada antes/depois |

## Faltam (cliente / M2)

- Foto real da fachada/bancada (autorizada).
- Foto real antes/depois da troca de vidro (autorizada).
- Depoimentos reais com autorização.
- Prazo de garantia definido.
- Tempo médio de reparo (se quiser publicar).
- Faixa de preço ou "a partir de" (opcional).
- Domínio e hospedagem.
- Perfil da Empresa no Google.
