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
