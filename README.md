# Assistente Ministerial

Assistente ministerial para estudo bíblico e exegese, em português, instalável
no celular (PWA), com **IA integrada** para gerar esboços de pregação e ajudar
na exegese, e com **tudo salvo no próprio dispositivo** — sem conta e sem
servidor. Só sai do aparelho o texto que você enviar para a IA ao gerar algo.

## Funcionalidades

- **Início** — versículo do dia em destaque, resumo (estudos, esboços,
  capítulos lidos e progresso do plano), leitura de hoje e atalhos.
- **Visual premium** — ícones próprios em SVG (sem emojis), navegação
  inferior flutuante, dourado sobre preto de verdade no tema escuro e marfim
  quente no tema claro; um único botão alterna Claro/Escuro.
- **Bíblia completa** — leitura em duas versões: **ARC e ARA** (textos
  carregados pela API pública [Bolls](https://bolls.life); capítulos lidos
  ficam em cache no dispositivo para reler offline). Navegação por livro e
  capítulo, busca dentro do capítulo, marcação de versículos com 5 cores,
  favoritos, tamanho da fonte ajustável e atalhos "Estudar este capítulo"
  (exegese) e "Gerar esboço deste texto" (IA). Para uso comercial, verifique
  as licenças das traduções com os detentores de direitos.
- **Voz** — dite o tema/texto base do esboço e use o "Pergunte à IA" para
  dúvidas de estudo bíblico por voz ou texto, com resposta falada
  (Web Speech API em pt-BR, quando o navegador suporta).
- **Dicionário bíblico** — busca de termos, pessoas, lugares e palavras no
  original, com verbete gerado pela IA (significado, origem, referências,
  contexto e aplicação) e atalhos de termos frequentes; verbetes consultados
  ficam salvos no dispositivo.
- **Planner ministerial** — agenda de compromissos, pedidos de oração (com
  marcação de respondido) e registro de visitas, tudo local; o arquivo de
  mensagens são os Esboços.
- **Manual de Cerimônia** — como conduzir as cerimônias da Assembleia de
  Deus: culto de ação de graças, velório (culto fúnebre), batismo nas águas,
  apresentação de criança, consagração de obreiro, Santa Ceia, casamento,
  noivado, aniversários da igreja e de obreiro, posse/transferência de pastor,
  inauguração de templo, dedicação de casa, culto de missões, culto de
  jovens/círculo de oração, formatura da EBD, culto de despedida e unção de
  enfermos/visita a hospital. Cada cerimônia traz objetivo, base bíblica,
  preparação, roteiro passo a passo, modelos de fala do dirigente, hinos
  sugeridos da Harpa Cristã e cuidados pastorais. Busca, favoritos, PDF e
  compartilhamento; conteúdo no app, funciona offline. Cada igreja/campo tem
  seus usos — a orientação do pastor local prevalece.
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
  quem vai ministrar com **recorte automático do fundo** (a pessoa fica
  integrada ao fundo do cartaz, sem moldura; dá para voltar à foto original),
  tema, versículo, nome, dia, hora e local, com 6 estilos de fundo (preto
  dourado, azul profundo, vinho, verde esmeralda, amanhecer e branco clean) e
  3 formatos (post quadrado 1080×1080, story 1080×1920 e cartaz A4); o
  layout se ajusta automaticamente para caber tudo (logo, foto, data e
  local) sem cortar nada, inclusive no quadrado.
  Enquadramento ajustável por formato: zoom de 0,5x a 3x (abaixo de 1 a foto
  aparece inteira), posição horizontal/vertical, arrastar a foto direto na
  prévia e pinçar com dois dedos para zoom. **Logomarca da igreja** opcional
  no cartaz (topo centro, cantos superiores ou rodapé, com tamanho
  ajustável): tratamento em selo circular, fundo transparente (remove o
  branco) ou original; a logo fica salva no aparelho (até ~512px) para
  reaproveitar, com botão para apagar. Prévia ao vivo, download em PNG e compartilhamento. A foto é
  processada só no dispositivo e não fica salva: o recorte usa o MediaPipe
  Image Segmenter (Google, Apache-2.0), baixado sob demanda via CDN na
  primeira utilização (poucos MB, depois fica em cache); a foto em si nunca
  é enviada para nenhum servidor.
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

- Os textos bíblicos (ARC e ARA) são fornecidos pela API pública Bolls e
  precisam de internet na primeira leitura de cada capítulo (depois ficam em
  cache). Para uso comercial/venda, é preciso verificar as licenças das
  traduções com os detentores de direitos.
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
