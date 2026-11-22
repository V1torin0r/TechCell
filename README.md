# TechCell — Landing Page

Landing page estática para a TechCell, assistência técnica de celulares em Barcarena/PA. Objetivo: ser encontrada na busca local, transmitir confiança nos primeiros segundos e levar o visitante ao WhatsApp.

## Como visualizar localmente

A página usa módulos ES (`<script type="module">`), então **não abre direto com `file://`**. Sirva a pasta com qualquer servidor estático, por exemplo:

```bash
npx serve .
# ou
python -m http.server 8000
```

Depois abra `http://localhost:3000` (ou a porta do servidor usado).

## Testes

```bash
npm test
```

São 33 testes com o runner nativo do Node (sem dependências). Eles verificam os fatos da empresa, os links de contato, a paleta, o contraste, o layout responsivo e a acessibilidade básica.

## Dados oficiais

| Campo | Valor |
| --- | --- |
| Nome | TechCell — manutenção técnica em celulares |
| Endereço | R. Olímpio Rodrigues, 943 - Barcarena, PA - CEP 68445-000 |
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
assets/js/main.js          menu mobile e animação de entrada
assets/img/                logo transparente, logo original e favicon
assets/…                   demais arquivos estáticos
tests/                     suíte de testes (node --test)
docs/superpowers/          design document e plano de implementação
```

## Antes de publicar — checklist

1. **Substitua os depoimentos ilustrativos.** Os três textos em `#depoimentos` foram escritos apenas para preencher o layout e estão marcados com `<!-- PLACEHOLDER: depoimento ilustrativo — substituir por fala real antes de publicar -->`. Eles **não são relatos de clientes reais**. Troque por falas verdadeiras (com autorização de quem as disse) antes de colocar a página no ar.
2. **Crie o Perfil da Empresa no Google (Google Meu Negócio)** com exatamente nome, endereço e telefone da tabela acima. É a principal alavanca para aparecer em "assistência de celular em Barcarena". A página não embuta mapa nem avaliações porque o perfil ainda não existe.
3. **Publique em qualquer hospedagem estática** (não é preciso servidor, banco ou build). Domínio e hospedagem são decisões futuras do contratante.
4. **Envie a URL para o Google Search Console** e acompanhe a consulta "assistência de celular em Barcarena".
5. **Confira os dois botões de contato** no celular: WhatsApp (`wa.me/5591993455018`) e ligação (`tel:+5591993455018`).
6. **Confira o layout no celular** (largura ~360px): sem rolagem horizontal, seis serviços legíveis e botões tocáveis.
