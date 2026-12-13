# TechCell — Landing Page

Landing page estática para a TechCell, assistência técnica de celulares em Barcarena/PA. Objetivo: ser encontrada na busca local, transmitir confiança nos primeiros segundos e levar o visitante ao WhatsApp.

## Como visualizar localmente

A página usa módulos ES (`<script type="module">`), então **não abre direto com `file://`**. O projeto inclui um servidor estático em Node puro, sem dependências:

```bash
npm run dev
```

Depois abra `http://localhost:8000`. O único requisito é **Node.js 18+** — funciona em Windows, macOS e Linux, sem Python e sem precisar baixar nada. A porta padrão é 8000 e pode ser alterada pela variável de ambiente `PORT`.

## Testes

```bash
npm test
```

A suíte usa o runner nativo do Node (sem dependências). Ela verifica os fatos da empresa, os links de contato, a paleta, o contraste, o layout responsivo, a acessibilidade básica e o servidor de desenvolvimento.

## Dados oficiais

| Campo | Valor |
| --- | --- |
| Nome | TechCell — manutenção técnica em celulares |
| Endereço | Jerônimo Pimentel, 1215 - Barcarena, PA - CEP 67400-212 |
| Horário | Segunda a sábado, 8h às 18h |
| WhatsApp e ligação | (91) 99345-5018 |
| Instagram | https://www.instagram.com/techcell_ofc1/ |
| Pagamento | Dinheiro, Pix, cartões de débito e crédito |

O número impresso na logo `(91) 98524-2860` **não** é número de atendimento e não está ligado a nenhum botão.

## Estrutura

```
index.html                 conteúdo e estrutura da página
assets/css/styles.css      paleta, layout responsivo,componentes
assets/js/contact.js       construtores dos links de contato
assets/js/main.js          menu mobile, ticket de WhatsApp e animação de entrada
assets/img/                logo transparente, logo original e favicon
assets/…                   demais arquivos estáticos
scripts/dev-server.js      servidor estático usado por npm run dev
tests/                     suíte de testes (node --test)
docs/superpowers/          design document e plano de implementação
```

## Antes de publicar — checklist

1. **Não publique depoimentos sem autorização.** Os antigos textos ilustrativos foram removidos; no lugar deles há um registro verificável em `#prova` (endereço, horário, telefone, 3+ anos e Instagram). Só adicione falas de clientes com autorização expressa de quem as disse.
2. **Crie o Perfil da Empresa no Google (Google Meu Negócio)** com exatamente nome, endereço e telefone da tabela acima. É a principal alavanca para aparecer em "assistência de celular em Barcarena". A página não embuta mapa nem avaliações porque o perfil ainda não existe.
3. **Publique em qualquer hospedagem estática** (não é preciso servidor, banco ou build). Domínio e hospedagem são decisões futuras do contratante.
4. **Envie a URL para o Google Search Console** e acompanhe a consulta "assistência de celular em Barcarena".
5. **Confira os dois botões de contato** no celular: WhatsApp (`wa.me/5591993455018`) e ligação (`tel:+5591993455018`).
6. **Confira o layout no celular** (largura ~360px): sem rolagem horizontal, seis serviços legíveis e botões tocáveis.

## Páginas
- `index.html` — vitrine da marca.
- `troca-de-vidro.html` — troca só do vidro (diferencial).

## Conteúdo
- Real onde existe fato; mock só onde falta prova (`data-mock` + `content/mocks.json`).
- `npm run release:check` bloqueia publicação enquanto houver mock.
