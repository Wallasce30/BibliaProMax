# Bíblia Exegese Pro

Assistente ministerial para estudo bíblico e exegese, em português, instalável
no celular (PWA), com **IA integrada** para gerar esboços de pregação e ajudar
na exegese, e com **tudo salvo no próprio dispositivo** — sem conta e sem
servidor. Só sai do aparelho o texto que você enviar para a IA ao gerar algo.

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
- **IA ministerial** — gerador de esboço de pregação (tema/texto base,
  público, duração e estilo) com título, introdução, contextos histórico,
  geográfico e teológico desenvolvidos, pontos com referências, ilustração,
  aplicação, conclusão e oração; o resultado pode ser salvo nos esboços,
  editado e exportado em **PDF** (botão "Gerar PDF", também nos esboços salvos). Na exegese, um botão analisa a referência e sugere
  contexto, palavras no original, estrutura, aplicação e oração.
- **Cartaz de divulgação** — gerador de imagem do culto/pregação: foto de
  quem vai ministrar (com zoom e enquadramento), tema, versículo, nome, dia,
  hora e local, com 6 estilos de fundo (preto dourado, azul profundo, vinho,
  verde esmeralda, amanhecer e branco clean) e 3 formatos (post quadrado
  1080×1080, story 1080×1920 e cartaz A4). Prévia ao vivo, download em PNG e
  compartilhamento. A foto é processada só no dispositivo e não fica salva.
- **Tema claro/escuro** e funcionamento offline após a primeira visita
  (service worker), com instalação na tela inicial do celular. As funções de
  IA precisam de internet.

## IA integrada

Como o app é um site estático (GitHub Pages), sem servidor, nenhuma chave de
API fica no código. Na aba **IA** você escolhe o provedor:

### Modo gratuito (padrão, sem chave)

Usa modelos gratuitos do [Kilo Gateway](https://api.kilo.ai) (com a
[Pollinations](https://text.pollinations.ai) como reserva), sem cadastro e
sem chave. São serviços gratuitos de terceiros: podem ter limites de uso e
instabilidade em horários de pico. Se o limite for atingido, o app avisa e
pede para aguardar antes de tentar de novo.

### Modo Gemini (sua chave gratuita)

Para qualidade melhor e mais estabilidade, crie uma chave gratuita
do Google Gemini:

1. Abra <https://aistudio.google.com/apikey> e entre com sua conta Google.
2. Toque em **"Create API key"** (criar chave de API).
3. Copie a chave e cole no campo da aba **IA** do aplicativo.

A chave fica guardada **somente no `localStorage` do seu dispositivo** e é
enviada apenas para a API do Google (no cabeçalho da requisição) quando você
gera algo. Você pode apagá-la a qualquer momento na mesma tela.

### Privacidade e cuidado com o conteúdo

- Ao usar a IA, o tema/texto que você digita é enviado ao serviço escolhido
  (Kilo/Pollinations no modo gratuito, Google no modo Gemini). Estudos, esboços e
  marcações salvos continuam apenas neste dispositivo.
- A IA é instruída a ser fiel ao texto bíblico e a não inventar versículos,
  mas **pode errar**: confira sempre as referências e adapte o esboço à sua
  igreja antes de pregar.

## Limitações

- O texto bíblico completo **não** vem embutido no app (direitos autorais e
  tamanho). Nos estudos, cole o texto da sua Bíblia ou do seu aplicativo
  preferido.
- Os dados ficam no `localStorage` do navegador/dispositivo (incluindo a
  chave do Gemini, se você salvar uma). Limpar os dados do navegador apaga
  estudos, esboços, marcações e a chave — não há sincronização nem backup
  automático entre aparelhos.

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
simples. IA via Kilo Gateway/Pollinations (gratuito, sem chave) ou Google
Gemini com a chave do próprio usuário, guardada só no dispositivo.
