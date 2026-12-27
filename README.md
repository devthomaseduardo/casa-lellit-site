# Casa L'Ellit · Site oficial

Site do salão de beleza Casa L'Ellit, em Nova Campinas (Campinas, SP). Apresenta os serviços da casa e o dia da noiva, e leva a cliente ao WhatsApp para agendar.

Produção: https://www.lellit.com.br

## Páginas

| Rota | Conteúdo |
|---|---|
| `/` | Entrada com os dois caminhos: serviços e dia da noiva |
| `/casalellit` | Serviços, o espaço, depoimentos, números da casa, Instagram e mapa |
| `/noivas` | Dia da noiva, galeria de noivas reais, cardápio de serviços e depoimentos |
| `/agendar` | Página de passagem para o WhatsApp: mostra a mensagem e abre a conversa em 2,5 s |
| `/politica-privacidade` | Política de privacidade |

## Como rodar

Pré-requisito: Node.js 22 ou superior.

```bash
npm install
npm run dev       # servidor local em http://localhost:5173
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Abre localmente a versão gerada pelo build |
| `npm run lint` | Verifica o código com ESLint |
| `npm test` | Confere se todo link de WhatsApp usa o número oficial do salão |

## Estrutura

```
public/                 Imagens (webp), logo, robots.txt e sitemap.xml
scripts/
  check-whatsapp.mjs    Teste do número de WhatsApp (roda no CI)
src/
  pages/                Uma página por rota
  components/
    casa/               Seções da página /casalellit
    noivas/             Seções da página /noivas
    layout/             Menu e rodapé
    shared/             Peças usadas nas duas páginas (botão flutuante, carrossel de depoimentos, imagem com skeleton, cookies)
  lib/
    whatsapp.js         Número oficial, mensagens e link para /agendar
    hours.js            Horário de funcionamento e "aberto agora"
    carousel.js         Configuração padrão dos carrosséis (passagem automática)
    usePageMeta.js      Título, descrição e tags sociais de cada página
  styles/index.css      Cores, tipografia e componentes visuais (botões, cards)
```

## Como alterar o que mais muda

- **Número do WhatsApp:** só em `src/lib/whatsapp.js`. O `npm test` falha se algum link usar outro número.
- **Horário de funcionamento:** `src/lib/hours.js`. O mapa e o botão flutuante usam o mesmo horário.
- **Botões de agendamento:** use `agendarPath("mensagem")` de `src/lib/whatsapp.js` com um `Link`. Assim o clique passa por `/agendar`, que mostra a mensagem antes de abrir o WhatsApp.
- **Fotos:** coloque em `public/` em formato webp, com no máximo 1920 px de largura.

## Padrão visual

- Títulos em EB Garamond, textos em Poppins.
- Classes de texto prontas em `index.css`: `eyebrow` (subtítulo pequeno), `section-title`, `section-lead`, e `on-photo` para seções com foto de fundo.
- Botões: `btn-primary`, `btn-cream`, `btn-outline`. Cards: `card`.
- Cores: título `#3a2e22`, texto `#6b5a50`, destaque `#a07f6e`, hover `#a86d60`.

## Deploy

A Vercel publica automaticamente cada merge na `main` em lellit.com.br. Pull requests ganham um link de prévia. O `vercel.json` envia todas as rotas para o `index.html`.

O CI (`.github/workflows/ci.yml`) roda lint, teste e build em cada push e pull request.

## Fluxo de trabalho

1. Crie uma branch a partir da `main`.
2. Rode `npm run lint`, `npm test` e `npm run build` antes de abrir o PR.
3. Abra o PR e confira a prévia da Vercel antes do merge.

Desenvolvido por Thomas Eduardo.
