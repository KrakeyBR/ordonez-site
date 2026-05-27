# Ordonez Advocacia de Trânsito

Site institucional em Next.js + Tailwind CSS, preparado para deploy via GitHub e hospedagem com Node.js.

Esta versão foi reformulada com base na identidade visual da Ordonez: paleta em azul marinho `#002469`, preto `#000000`, branco `#FFFFFF`, linguagem visual séria, moderna, exclusiva e confiável, uso do símbolo/pattern da marca e textos alinhados a uma advocacia de trânsito premium, clara e responsável.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Build

```bash
npm run build
npm run start
```

## Dados para ajustar

Edite `src/lib/site.ts` com:

- Telefone/WhatsApp
- E-mail
- Instagram
- Domínio
- Endereço
- Horário de atendimento

## Identidade visual

Os arquivos de logo e pattern usados no site estão em `public/`:

- `logo-ordonez-gray.png`
- `logo-ordonez-white.png`
- `logo-mark-blue.png`
- `pattern-ordonez.png`
- `favicon.png`

A fonte oficial informada no manual é Stem Medium. Os arquivos de fonte não foram incluídos no projeto por questão de licenciamento. Caso o escritório tenha licença para uso web, converta a fonte para WOFF2, coloque em `public/fonts/` e adicione o `@font-face` em `src/app/globals.css`.

## Deploy sugerido na Hostinger

- Install command: `npm install`
- Build command: `npm run build`
- Start command: `npm run start -- -p $PORT`
- Node.js: 20 ou superior

## Antes de publicar

1. Ajuste os dados de contato em `src/lib/site.ts`.
2. Confirme o domínio definitivo em `siteConfig.domain`.
3. Atualize o Instagram oficial.
4. Inclua o endereço completo apenas se o escritório realmente atender no local informado.
