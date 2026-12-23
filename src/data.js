// Dados de referência do app: os 66 livros, versículos do dia e o plano de leitura.
// O texto bíblico é carregado pela API Bolls (aba Bíblia); aqui ficam só os metadados.

// [nome, testamento ('AT' | 'NT'), nº de capítulos]
const RAW_BOOKS = [
  ['Gênesis', 'AT', 50], ['Êxodo', 'AT', 40], ['Levítico', 'AT', 27], ['Números', 'AT', 36],
  ['Deuteronômio', 'AT', 34], ['Josué', 'AT', 24], ['Juízes', 'AT', 21], ['Rute', 'AT', 4],
  ['1 Samuel', 'AT', 31], ['2 Samuel', 'AT', 24], ['1 Reis', 'AT', 22], ['2 Reis', 'AT', 25],
  ['1 Crônicas', 'AT', 29], ['2 Crônicas', 'AT', 36], ['Esdras', 'AT', 10], ['Neemias', 'AT', 13],
  ['Ester', 'AT', 10], ['Jó', 'AT', 42], ['Salmos', 'AT', 150], ['Provérbios', 'AT', 31],
  ['Eclesiastes', 'AT', 12], ['Cânticos', 'AT', 8], ['Isaías', 'AT', 66], ['Jeremias', 'AT', 52],
  ['Lamentações', 'AT', 5], ['Ezequiel', 'AT', 48], ['Daniel', 'AT', 12], ['Oseias', 'AT', 14],
  ['Joel', 'AT', 3], ['Amós', 'AT', 9], ['Obadias', 'AT', 1], ['Jonas', 'AT', 4],
  ['Miqueias', 'AT', 7], ['Naum', 'AT', 3], ['Habacuque', 'AT', 3], ['Sofonias', 'AT', 3],
  ['Ageu', 'AT', 2], ['Zacarias', 'AT', 14], ['Malaquias', 'AT', 4],
  ['Mateus', 'NT', 28], ['Marcos', 'NT', 16], ['Lucas', 'NT', 24], ['João', 'NT', 21],
  ['Atos', 'NT', 28], ['Romanos', 'NT', 16], ['1 Coríntios', 'NT', 16], ['2 Coríntios', 'NT', 13],
  ['Gálatas', 'NT', 6], ['Efésios', 'NT', 6], ['Filipenses', 'NT', 4], ['Colossenses', 'NT', 4],
  ['1 Tessalonicenses', 'NT', 5], ['2 Tessalonicenses', 'NT', 3], ['1 Timóteo', 'NT', 6],
  ['2 Timóteo', 'NT', 4], ['Tito', 'NT', 3], ['Filemom', 'NT', 1], ['Hebreus', 'NT', 13],
  ['Tiago', 'NT', 5], ['1 Pedro', 'NT', 5], ['2 Pedro', 'NT', 3], ['1 João', 'NT', 5],
  ['2 João', 'NT', 1], ['3 João', 'NT', 1], ['Judas', 'NT', 1], ['Apocalipse', 'NT', 22],
];

export const BOOKS = RAW_BOOKS.map(([name, testament, chapters], index) => ({
  id: index,
  name,
  testament,
  chapters,
}));

// Versículos curtos e bem conhecidos (Almeida antiga, domínio público).
export const VERSES = [
  { ref: 'Salmos 23:1', text: 'O Senhor é o meu pastor, nada me faltará.' },
  { ref: 'João 3:16', text: 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.' },
  { ref: 'Filipenses 4:13', text: 'Posso todas as coisas em Cristo que me fortalece.' },
  { ref: 'Josué 1:9', text: 'Esforça-te e tem bom ânimo; não temas, nem te espantes; porque o Senhor teu Deus é contigo, por onde quer que andares.' },
  { ref: 'Isaías 41:10', text: 'Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, e te ajudo.' },
  { ref: 'Salmos 119:105', text: 'Lâmpada para os meus pés é tua palavra, e luz para o meu caminho.' },
  { ref: 'Provérbios 3:5', text: 'Confia no Senhor de todo o teu coração, e não te apoies no teu próprio entendimento.' },
  { ref: 'Romanos 8:28', text: 'E sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus.' },
  { ref: 'Mateus 11:28', text: 'Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.' },
  { ref: 'Lamentações 3:22-23', text: 'As misericórdias do Senhor são a causa de não sermos consumidos; novas são cada manhã.' },
  { ref: 'Salmos 46:1', text: 'Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.' },
  { ref: '2 Timóteo 3:16', text: 'Toda a Escritura é divinamente inspirada, e proveitosa para ensinar, para repreender, para corrigir, para instruir em justiça.' },
  { ref: 'Salmos 121:1-2', text: 'Elevo os meus olhos para os montes; de onde vem o meu socorro? O meu socorro vem do Senhor.' },
  { ref: 'Gálatas 5:22', text: 'Mas o fruto do Espírito é: amor, gozo, paz, longanimidade, benignidade, bondade, fé.' },
];


// Devocional de cada versículo do dia: abre na hora, sem depender de internet.
// A IA pode gerar uma reflexão nova, mas o devocional nunca fica em branco.
export const DEVOTIONALS = {
  'Salmos 23:1': {
    titulo: 'O Pastor que cuida de você',
    reflexao: 'Davi não diz apenas que Deus é pastor; ele diz "o meu pastor". É uma relação pessoal: o Senhor conhece você pelo nome, sabe onde dói e do que você precisa antes mesmo de pedir.\n\n"Nada me faltará" não é promessa de riqueza, mas de cuidado: quem tem o Pastor tem o essencial — direção, proteção e presença em cada vale.',
    aplicacao: 'Hoje, antes de se preocupar com o que falta, agradeça pelo que o Pastor já providenciou e descanse nEle.',
    oracao: 'Senhor, Tu és o meu Pastor. Cuida de mim e da minha família hoje. Que eu descanse na Tua provisão e siga a Tua direção. Amém.',
  },
  'João 3:16': {
    titulo: 'O maior amor do mundo',
    reflexao: 'Deus amou o mundo de tal maneira que deu o que tinha de mais precioso: o Seu Filho. O amor de Deus não é discurso, é entrega.\n\nQuem crê em Jesus não recebe apenas uma religião, recebe vida eterna — uma vida nova que começa agora, com perdão, paz e esperança.',
    aplicacao: 'Hoje, lembre alguém desse amor: compartilhe este versículo com uma pessoa que precisa ouvir que é amada por Deus.',
    oracao: 'Pai, obrigado pelo Teu grande amor demonstrado em Jesus. Ajuda-me a viver esse amor e a anunciá-lo com alegria. Amém.',
  },
  'Filipenses 4:13': {
    titulo: 'Força para cada dia',
    reflexao: 'Paulo escreveu isso preso, depois de aprender a viver contente na fartura e na escassez. A força dele não vinha das circunstâncias, vinha de Cristo.\n\n"Posso todas as coisas" significa: com Cristo, você suporta, persevera e vence cada estação da vida — sem desistir no meio do caminho.',
    aplicacao: 'Diante do desafio de hoje, declare: "Em Cristo, eu posso". Dê o próximo passo confiando na força dEle, não só na sua.',
    oracao: 'Senhor Jesus, fortalece-me hoje. Nas minhas fraquezas, sê a minha força; nas minhas lutas, sê a minha vitória. Amém.',
  },
  'Josué 1:9': {
    titulo: 'Coragem para avançar',
    reflexao: 'Josué estava diante de uma missão enorme depois da morte de Moisés. A ordem de Deus não foi "não sinta medo", mas "esforça-te e tem bom ânimo" — porque a presença dEle iria junto.\n\nA coragem bíblica não é ausência de medo; é avançar sabendo que o Senhor teu Deus é contigo por onde quer que andares.',
    aplicacao: 'Identifique um passo que você vem adiando por medo e dê esse passo hoje, confiando na presença de Deus.',
    oracao: 'Senhor, dá-me coragem para avançar. Vai comigo em cada decisão de hoje e guarda o meu coração em paz. Amém.',
  },
  'Isaías 41:10': {
    titulo: 'Não temas, Eu sou contigo',
    reflexao: 'Deus fala diretamente ao coração assombrado: "Não temas, porque eu sou contigo". A razão para não temer não é a força do problema diminuir, é a presença de Deus aumentar.\n\nEle promete fortalecer, ajudar e sustentar com a destra da Sua justiça. Você não está segurando Deus; é Deus quem está segurando você.',
    aplicacao: 'Quando a ansiedade apertar hoje, respire fundo e repita: "Deus é comigo, Ele me fortalece e me ajuda".',
    oracao: 'Pai, tira de mim o medo e enche-me da Tua paz. Sustenta-me com a Tua mão poderosa neste dia. Amém.',
  },
  'Salmos 119:105': {
    titulo: 'Luz para o caminho',
    reflexao: 'A Palavra de Deus é lâmpada para os pés: ilumina o próximo passo, mesmo quando não enxergamos a estrada inteira.\n\nQuem anda guiado pela Bíblia não anda no escuro. Cada decisão tomada à luz da Palavra é um passo seguro, ainda que o caminho seja estreito.',
    aplicacao: 'Antes de decidir algo importante hoje, abra a Bíblia e procure a direção de Deus para esse passo.',
    oracao: 'Senhor, a Tua Palavra é luz para mim. Guia os meus passos hoje e guarda-me de tropeçar. Amém.',
  },
  'Provérbios 3:5': {
    titulo: 'Confiança de todo o coração',
    reflexao: 'Confiar de todo o coração é entregar a Deus também aquilo que não entendemos. Nosso entendimento é limitado; o cuidado de Deus, não.\n\nQuando paramos de nos apoiar só na nossa lógica, abrimos espaço para Deus endireitar as nossas veredas de um jeito que nunca imaginaríamos.',
    aplicacao: 'Entregue a Deus, em oração, aquela situação que você não consegue resolver sozinho — e confie de verdade.',
    oracao: 'Senhor, eu confio em Ti de todo o meu coração. Endireita os meus caminhos e ensina-me a descansar na Tua vontade. Amém.',
  },
  'Romanos 8:28': {
    titulo: 'Tudo coopera para o bem',
    reflexao: 'Romanos 8:28 nos lembra que Deus está no controle da história, inclusive das situações que não entendemos. "Todas as coisas" inclui alegrias e também provações, e o "bem" é o que Deus, em sua sabedoria, prepara para os que o amam.\n\nIsso não significa que não haverá dor ou perda, mas que nada escapa do cuidado do Senhor. Para quem ama a Deus, cada circunstância pode se tornar instrumento de crescimento e de conformação à vontade do Pai.',
    aplicacao: 'Hoje, diante de algo que não faz sentido, entregue a Deus em oração e confie que Ele pode usar até isso para o seu bem espiritual.',
    oracao: 'Senhor, eu te amo e confio em Ti. Ajuda-me a crer que tudo o que acontece pode servir ao Teu propósito em minha vida. Dá-me paz quando não entender o caminho. E conduz-me, passo a passo, ao bem que tens preparado. Amém.',
  },
  'Mateus 11:28': {
    titulo: 'Descanso para os cansados',
    reflexao: 'Jesus faz um convite, não uma exigência: "Vinde a mim". Ele chama justamente os cansados e sobrecarregados — quem não tem forças para se apresentar "bem" diante de Deus.\n\nO descanso que Cristo oferece não é só parar; é trocar o peso que carregamos pelo jugo leve dEle, aprendendo com o Mestre manso e humilde de coração.',
    aplicacao: 'Separe alguns minutos hoje para estar a sós com Jesus em oração, entregando a Ele o peso que você carrega.',
    oracao: 'Jesus, eu venho a Ti cansado. Recebe o meu peso e dá-me o Teu descanso. Renova as minhas forças hoje. Amém.',
  },
  'Lamentações 3:22-23': {
    titulo: 'Novas misericórdias a cada manhã',
    reflexao: 'Jeremias escreveu isso no meio da ruína de Jerusalém. Mesmo cercado de dor, ele enxergou uma verdade que sustenta: as misericórdias do Senhor não têm fim.\n\nCada manhã é uma prova de que Deus não desistiu de você. O que passou, passou; hoje há misericórdia nova, graça nova e uma nova oportunidade de recomeçar.',
    aplicacao: 'Comece o dia agradecendo: liste três misericórdias de Deus que você já pode ver nesta manhã.',
    oracao: 'Senhor, obrigado porque as Tuas misericórdias se renovam hoje sobre mim. Dá-me um coração grato e cheio de esperança. Amém.',
  },
  'Salmos 46:1': {
    titulo: 'Refúgio bem presente',
    reflexao: 'Deus é refúgio e fortaleza — lugar de abrigo e força para lutar. E o salmista destaca: Ele é "socorro bem presente na angústia", não um socorro distante ou atrasado.\n\nNa hora da angústia, você não precisa correr para longe; corra para Deus. Ele está presente, perto, pronto para socorrer.',
    aplicacao: 'Na primeira dificuldade de hoje, em vez de se desesperar, ore primeiro: Deus é o seu refúgio presente.',
    oracao: 'Deus, Tu és o meu refúgio e a minha fortaleza. Socorre-me nas angústias de hoje e guarda a minha família. Amém.',
  },
  '2 Timóteo 3:16': {
    titulo: 'A Palavra que transforma',
    reflexao: 'Toda a Escritura é inspirada por Deus — não é apenas um livro antigo, é a voz do Senhor para ensinar, corrigir e instruir em justiça.\n\nQuem se alimenta da Palavra diariamente cresce firme, discernindo o certo do errado e sendo preparado para toda boa obra.',
    aplicacao: 'Reserve um tempo hoje para ler a Bíblia com atenção, nem que seja um capítulo, e anote o que Deus falar com você.',
    oracao: 'Senhor, fala comigo pela Tua Palavra hoje. Ensina-me, corrige-me e prepara-me para Te servir. Amém.',
  },
  'Salmos 121:1-2': {
    titulo: 'O socorro vem do Senhor',
    reflexao: 'O salmista levanta os olhos para os montes e pergunta de onde vem o socorro. A resposta muda tudo: "O meu socorro vem do Senhor, que fez o céu e a terra".\n\nSeu socorro não depende de pessoas, dinheiro ou circunstâncias. Quem fez o céu e a terra é poderoso para guardar a sua vida em cada caminho.',
    aplicacao: 'Levante os olhos hoje: em vez de olhar só para o problema, olhe para o Deus que fez o céu e a terra.',
    oracao: 'Senhor, o meu socorro vem de Ti. Guarda a minha entrada e a minha saída, hoje e sempre. Amém.',
  },
  'Gálatas 5:22': {
    titulo: 'O fruto do Espírito',
    reflexao: 'O fruto do Espírito não é fabricado por esforço humano; ele nasce de uma vida ligada a Cristo. Amor, gozo, paz, longanimidade, benignidade, bondade e fé são sinais de quem anda no Espírito.\n\nQuanto mais perto de Jesus, mais o caráter dEle aparece em nós — em casa, no trabalho e na igreja.',
    aplicacao: 'Escolha um fruto para praticar hoje de propósito: paciência com alguém, bondade com um vizinho ou paz em meio à pressa.',
    oracao: 'Espírito Santo, produz em mim o Teu fruto hoje. Que a minha vida mostre o caráter de Jesus. Amém.',
  },
};

export function verseOfDay(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date - start) / 86400000);
  return VERSES[dayOfYear % VERSES.length];
}

// Plano de leitura: Novo Testamento em 90 dias.
// Distribui os 260 capítulos do NT em sequência, ~3 por dia.
export function buildReadingPlan() {
  const chapters = [];
  for (const book of BOOKS.filter((b) => b.testament === 'NT')) {
    for (let c = 1; c <= book.chapters; c += 1) chapters.push({ book: book.name, chapter: c });
  }
  const days = 90;
  const plan = [];
  for (let d = 0; d < days; d += 1) {
    // Distribui os 260 capítulos de forma equilibrada: dias de 2 ou 3 capítulos.
    const from = Math.round((d * chapters.length) / days);
    const to = Math.round(((d + 1) * chapters.length) / days);
    const slice = chapters.slice(from, to);
    if (!slice.length) break;
    // Agrupa capítulos do mesmo livro: "Mateus 1–3" ou "João 21 · Atos 1–2"
    const parts = [];
    for (const item of slice) {
      const last = parts[parts.length - 1];
      if (last && last.book === item.book && item.chapter === last.to + 1) last.to = item.chapter;
      else parts.push({ book: item.book, from: item.chapter, to: item.chapter });
    }
    plan.push({
      day: d + 1,
      label: parts
        .map((p) => (p.from === p.to ? `${p.book} ${p.from}` : `${p.book} ${p.from}–${p.to}`))
        .join(' · '),
    });
  }
  return plan;
}
