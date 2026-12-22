// Dados de referência do app: os 66 livros, versículos do dia e o plano de leitura.
// Nenhum texto bíblico completo é embutido — nos estudos, o texto é colado pelo usuário.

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
