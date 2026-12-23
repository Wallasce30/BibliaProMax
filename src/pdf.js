/* Geração de PDF do esboço de pregação, direto no dispositivo.
 * Usa jsPDF (import dinâmico, só carrega ao gerar o PDF). */

function slug(text) {
  return (text || 'esboco')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'esboco';
}

export async function generateSermonPDF(sermon) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const maxWidth = pageWidth - margin * 2;
  let y = margin;

  const ensureSpace = (needed) => {
    if (y + needed > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const write = (text, { size = 11, bold = false, gap = 2, lineHeight = 5.4 } = {}) => {
    if (!text?.trim()) return;
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    for (const paragraph of String(text).split('\n')) {
      const lines = doc.splitTextToSize(paragraph || ' ', maxWidth);
      for (const line of lines) {
        ensureSpace(lineHeight);
        doc.text(line, margin, y);
        y += lineHeight;
      }
    }
    y += gap;
  };

  const heading = (text) => {
    ensureSpace(12);
    y += 3;
    write(text, { size: 13, bold: true, gap: 2.5, lineHeight: 6.2 });
  };

  // Cabeçalho
  write('Assistente Ministerial — Esboço de pregação', { size: 9, gap: 4 });
  write(sermon.title || 'Esboço de pregação', { size: 19, bold: true, gap: 3, lineHeight: 8.5 });
  if (sermon.baseText) write(`Texto base: ${sermon.baseText}`, { bold: true });
  if (sermon.theme) write(`Tema: ${sermon.theme}`);

  if (sermon.intro) { heading('Introdução'); write(sermon.intro); }
  if (sermon.historicalContext) { heading('Contexto histórico'); write(sermon.historicalContext); }
  if (sermon.geographicalContext) { heading('Contexto geográfico'); write(sermon.geographicalContext); }
  if (sermon.theologicalContext) { heading('Contexto teológico'); write(sermon.theologicalContext); }

  const points = (sermon.points || []).filter((p) => p?.trim());
  if (points.length) {
    heading('Pontos da mensagem');
    points.forEach((point, i) => write(`${i + 1}. ${point}`, { gap: 3.5 }));
  }

  if (sermon.illustration) { heading('Ilustração sugerida'); write(sermon.illustration); }
  if (sermon.application) { heading('Aplicação prática'); write(sermon.application); }
  if (sermon.conclusion) { heading('Conclusão / apelo'); write(sermon.conclusion); }
  if (sermon.prayer) { heading('Oração final'); write(sermon.prayer); }

  if (sermon.aiGenerated) {
    y += 4;
    write('Esboço gerado com ajuda de IA. Confira as referências bíblicas e os dados de contexto antes de pregar.', { size: 9 });
  }

  // Numeração de páginas
  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i += 1) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(`${i} / ${total}`, pageWidth - margin, pageHeight - 10, { align: 'right' });
  }

  doc.save(`${slug(sermon.title)}.pdf`);
}

/* PDF de uma cerimônia do Manual de Cerimônia. */
export async function generateCeremonyPDF(ceremony) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const maxWidth = pageWidth - margin * 2;
  let y = margin;

  const ensureSpace = (needed) => {
    if (y + needed > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const write = (text, { size = 11, bold = false, gap = 2, lineHeight = 5.4 } = {}) => {
    if (!text?.trim()) return;
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    for (const paragraph of String(text).split('\n')) {
      const lines = doc.splitTextToSize(paragraph || ' ', maxWidth);
      for (const line of lines) {
        ensureSpace(lineHeight);
        doc.text(line, margin, y);
        y += lineHeight;
      }
    }
    y += gap;
  };

  const heading = (text) => {
    ensureSpace(12);
    y += 3;
    write(text, { size: 13, bold: true, gap: 2.5, lineHeight: 6.2 });
  };

  const bullets = (items) => (items || []).forEach((item) => write(`• ${item}`, { gap: 1.5 }));

  write('Assistente Ministerial — Manual de Cerimônia', { size: 9, gap: 4 });
  write(ceremony.title, { size: 19, bold: true, gap: 3, lineHeight: 8.5 });
  if (ceremony.summary) write(ceremony.summary);

  heading('Objetivo');
  write(ceremony.objective);

  heading('Base bíblica');
  bullets(ceremony.base);

  heading('Preparação');
  bullets(ceremony.preparation);

  heading('Roteiro passo a passo');
  (ceremony.script || []).forEach((step, i) => {
    write(`${i + 1}. ${step.title}`, { bold: true, gap: 1 });
    write(step.text, { gap: 3.5 });
  });

  heading('Modelos de fala do dirigente');
  (ceremony.speeches || []).forEach((speech) => {
    write(speech.title, { bold: true, gap: 1 });
    write(`"${speech.text}"`, { gap: 3.5 });
  });

  heading('Hinos sugeridos (Harpa Cristã)');
  bullets(ceremony.hymns);

  heading('Cuidados pastorais');
  bullets(ceremony.care);

  y += 4;
  write(
    'Cada igreja e cada campo têm seus usos e costumes. Este manual é um guia prático: a orientação do seu pastor local prevalece sempre.',
    { size: 9 },
  );

  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i += 1) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(`${i} / ${total}`, pageWidth - margin, pageHeight - 10, { align: 'right' });
  }

  doc.save(`cerimonia-${slug(ceremony.title)}.pdf`);
}

/* ---------- devocional do dia em PDF (para compartilhar) ---------- */

export async function generateDevotionalPDF({ verse, dev, dateLabel }) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const margin = 20;
  const maxWidth = W - margin * 2;
  const cream = [251, 246, 234];
  const gold = [168, 124, 32];
  const goldSoft = [232, 201, 138];
  const ink = [43, 34, 20];
  const muted = [110, 96, 70];

  const paintPage = () => {
    doc.setFillColor(...cream);
    doc.rect(0, 0, W, H, 'F');
    doc.setDrawColor(...goldSoft);
    doc.setLineWidth(0.6);
    doc.roundedRect(10, 10, W - 20, H - 20, 4, 4, 'S');
    doc.setLineWidth(0.25);
    doc.roundedRect(12.5, 12.5, W - 25, H - 25, 3, 3, 'S');
  };

  paintPage();
  let y = 30;

  const ensureSpace = (needed) => {
    if (y + needed > H - 26) {
      doc.addPage();
      paintPage();
      y = 30;
    }
  };

  const centered = (text, { font = 'times', style = 'normal', size = 12, color = ink, gap = 3, lineHeight = 6 } = {}) => {
    if (!text?.trim()) return;
    doc.setFont(font, style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    for (const paragraph of String(text).split('\n')) {
      const lines = doc.splitTextToSize(paragraph || ' ', maxWidth - 8);
      for (const line of lines) {
        ensureSpace(lineHeight);
        doc.text(line, W / 2, y, { align: 'center' });
        y += lineHeight;
      }
    }
    y += gap;
  };

  const body = (text, { size = 11.5, gap = 4, lineHeight = 6.1 } = {}) => {
    if (!text?.trim()) return;
    doc.setFont('times', 'normal');
    doc.setFontSize(size);
    doc.setTextColor(...ink);
    for (const paragraph of String(text).split(/\n+/).filter(Boolean)) {
      const lines = doc.splitTextToSize(paragraph, maxWidth);
      for (const line of lines) {
        ensureSpace(lineHeight);
        doc.text(line, margin, y);
        y += lineHeight;
      }
      y += 2;
    }
    y += gap - 2;
  };

  const cardSection = (title, text) => {
    if (!text?.trim()) return;
    const innerWidth = maxWidth - 14;
    doc.setFont('times', 'normal');
    doc.setFontSize(12.5);
    const paragraphs = String(text).split(/\n+/).filter(Boolean)
      .map((para) => doc.splitTextToSize(para, innerWidth));
    const lineCount = paragraphs.reduce((sum, lines) => sum + lines.length, 0);
    const cardHeight = 13 + lineCount * 6.8 + (paragraphs.length - 1) * 3 + 6;
    ensureSpace(cardHeight + 5);
    // fundo do card
    doc.setFillColor(255, 252, 244);
    doc.setDrawColor(...goldSoft);
    doc.setLineWidth(0.45);
    doc.roundedRect(margin - 4, y - 6, maxWidth + 8, cardHeight, 4, 4, 'FD');
    // faixa dourada lateral
    doc.setFillColor(...gold);
    doc.roundedRect(margin - 4, y - 6, 2.2, cardHeight, 1, 1, 'F');
    let cy = y + 1;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...gold);
    doc.text(title.toUpperCase(), margin + 3, cy);
    cy += 7.5;
    doc.setFont('times', 'normal');
    doc.setFontSize(12.5);
    doc.setTextColor(...ink);
    paragraphs.forEach((lines, pi) => {
      for (const line of lines) {
        doc.text(line, margin + 3, cy);
        cy += 6.8;
      }
      if (pi < paragraphs.length - 1) cy += 3;
    });
    y += cardHeight + 5;
  };

  // Cruz dourada
  doc.setDrawColor(...gold);
  doc.setLineWidth(1.1);
  doc.line(W / 2, y - 8, W / 2, y + 2);
  doc.line(W / 2 - 3.4, y - 4.6, W / 2 + 3.4, y - 4.6);
  y += 9;

  centered('DEVOCIONAL DO DIA', { font: 'helvetica', style: 'bold', size: 10, color: gold, gap: 1, lineHeight: 5 });
  if (dateLabel) centered(dateLabel, { font: 'helvetica', size: 9, color: muted, gap: 5, lineHeight: 4.5 });
  if (dev?.titulo) centered(dev.titulo, { style: 'bold', size: 23, gap: 7, lineHeight: 10 });

  // Versículo em destaque
  centered(`“${verse.text}”`, { style: 'italic', size: 16.5, gap: 3, lineHeight: 8.4 });
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.7);
  doc.line(W / 2 - 12, y - 2, W / 2 + 12, y - 2);
  y += 3.5;
  centered(verse.ref, { font: 'helvetica', style: 'bold', size: 11, color: gold, gap: 7, lineHeight: 5.5 });

  cardSection('Reflexão', dev?.reflexao);
  cardSection('Para hoje', dev?.aplicacao);
  cardSection('Oração', dev?.oracao);

  // Rodapé
  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i += 1) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...muted);
    doc.text('Assistente Ministerial — devocional diário', W / 2, H - 17, { align: 'center' });
  }

  const filename = `devocional-${slug(verse.ref)}.pdf`;
  return { blob: doc.output('blob'), filename };
}
