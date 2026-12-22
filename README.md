# Bíblia Exegese Pro

Assistente ministerial para estudo bíblico e exegese, em português, instalável
no celular (PWA) e com **tudo salvo no próprio dispositivo** — sem conta, sem
servidor e sem enviar seus estudos para a internet.

## Funcionalidades

- **Início** — versículo do dia, resumo (estudos, esboços, capítulos lidos e
  progresso do plano), leitura de hoje e atalhos.
- **Livros da Bíblia** — os 66 livros com testamento e número de capítulos,
  busca, filtro Antigo/Novo Testamento e marcação de capítulos lidos.
- **Exegese guiada** — crie estudos com referência, texto bíblico colado por
  você, contexto histórico, palavras-chave no original, estrutura do texto,
  aplicação prática e oração. Busca, edição e exclusão incluídas.
- **Esboços de sermão** — título, tema, texto base, introdução, pontos
  dinâmicos e conclusão/apelo. Busca, edição e exclusão incluídas.
- **Plano de leitura** — Novo Testamento em 90 dias, com checklist diário e
  barra de progresso.
- **Tema claro/escuro** e funcionamento offline após a primeira visita
  (service worker), com instalação na tela inicial do celular.

## Limitações

- O texto bíblico completo **não** vem embutido no app (direitos autorais e
  tamanho). Nos estudos, cole o texto da sua Bíblia ou do seu aplicativo
  preferido.
- Os dados ficam no `localStorage` do navegador/dispositivo. Limpar os dados
  do navegador apaga estudos, esboços e marcações — não há sincronização nem
  backup automático entre aparelhos.

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org/) 18 ou mais recente.

```bash
npm install
npm run dev
```

Abra o endereço que o Vite mostrar (geralmente http://localhost:5173).

## Build de produção

```bash
npm run build
npm run preview   # para testar o build localmente
```

O resultado fica na pasta `dist/`.

## Publicar no GitHub Pages

O `vite.config.js` já usa `base: './'`, então o build funciona na subpasta do
repositório. Uma forma simples de publicar:

1. Rode `npm run build`.
2. Publique o conteúdo da pasta `dist/` na branch `gh-pages` do repositório
   (por exemplo com a ferramenta `gh-pages`: `npx gh-pages -d dist`).
3. No GitHub, vá em **Settings → Pages** e selecione a branch `gh-pages`.

Alternativa: usar o GitHub Actions para rodar o build e publicar a pasta
`dist/` automaticamente a cada push na branch principal.

## Tecnologia

React + Vite (JavaScript), CSS próprio, PWA com manifest e service worker
simples. Nenhum dado sai do dispositivo.
