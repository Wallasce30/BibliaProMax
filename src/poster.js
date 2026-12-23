/* Gerador de cartaz de divulgação (culto/pregação) desenhado em Canvas.
 * Tudo acontece no dispositivo: a foto anexada nunca sai do aparelho. */

export const POSTER_FORMATS = [
  { id: 'quadrado', label: 'Post quadrado (1080×1080)', width: 1080, height: 1080 },
  { id: 'story', label: 'Story (1080×1920)', width: 1080, height: 1920 },
  { id: 'a4', label: 'Cartaz A4 (1240×1754)', width: 1240, height: 1754 },
];

export const POSTER_STYLES = [
  {
    id: 'preto-dourado', label: 'Preto dourado',
    bg: ['#050505', '#171106', '#000000'], glow: 'rgba(245,197,66,0.35)',
    accent: '#f5c542', text: '#ffffff', sub: '#e8dcc0', deco: 'rgba(245,197,66,',
  },
  {
    id: 'azul-profundo', label: 'Azul profundo',
    bg: ['#04122e', '#0a2a63', '#02081a'], glow: 'rgba(96,165,250,0.40)',
    accent: '#7dd3fc', text: '#ffffff', sub: '#c7ddff', deco: 'rgba(125,211,252,',
  },
  {
    id: 'vinho', label: 'Vinho',
    bg: ['#2b0510', '#5c0f24', '#17030a'], glow: 'rgba(251,113,133,0.32)',
    accent: '#fda4af', text: '#fff7f7', sub: '#f3cfd4', deco: 'rgba(253,164,175,',
  },
  {
    id: 'esmeralda', label: 'Verde esmeralda',
    bg: ['#02180f', '#065f46', '#010d08'], glow: 'rgba(52,211,153,0.35)',
    accent: '#6ee7b7', text: '#ffffff', sub: '#c9f2df', deco: 'rgba(110,231,183,',
  },
  {
    id: 'amanhecer', label: 'Amanhecer',
    bg: ['#2e1065', '#9d2c5a', '#f59e0b'], glow: 'rgba(253,224,171,0.45)',
    accent: '#fde68a', text: '#ffffff', sub: '#ffe9d6', deco: 'rgba(253,230,138,',
  },
  {
    id: 'branco-clean', label: 'Branco clean',
    bg: ['#ffffff', '#eef0ff', '#dfe4ff'], glow: 'rgba(99,102,241,0.20)',
    accent: '#4f46e5', text: '#1e1b4b', sub: '#45417d', deco: 'rgba(79,70,229,',
  },
];

export const LOGO_POSITIONS = [
  { id: 'topo-centro', label: 'Topo (centro)' },
  { id: 'topo-esquerda', label: 'Canto superior esquerdo' },
  { id: 'topo-direita', label: 'Canto superior direito' },
  { id: 'rodape-centro', label: 'Rodapé (centro)' },
];

export const LOGO_MODES = [
  { id: 'circulo', label: 'Selo circular (recorta em círculo)' },
  { id: 'transparente', label: 'Fundo transparente (remove o branco)' },
  { id: 'original', label: 'Original (como veio)' },
];

const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/* Escolhe o maior tamanho de fonte (até maxSize) em que o texto cabe
 * em no máximo maxLines linhas dentro de maxWidth. */
function fitFont(ctx, text, { maxWidth, maxSize, minSize, maxLines, weight = 800, style = '' }) {
  for (let size = maxSize; size >= minSize; size -= 4) {
    ctx.font = `${style} ${weight} ${size}px ${FONT}`.trim();
    const lines = wrapText(ctx, text, maxWidth);
    if (lines.length <= maxLines) return { size, lines };
  }
  ctx.font = `${style} ${weight} ${minSize}px ${FONT}`.trim();
  return { size: minSize, lines: wrapText(ctx, text, maxWidth).slice(0, maxLines) };
}

function drawBackground(ctx, W, H, style) {
  const grad = ctx.createLinearGradient(0, 0, W * 0.35, H);
  grad.addColorStop(0, style.bg[0]);
  grad.addColorStop(0.55, style.bg[1]);
  grad.addColorStop(1, style.bg[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Brilho radial no topo (luz vindo de cima)
  const glow = ctx.createRadialGradient(W / 2, -H * 0.12, 0, W / 2, -H * 0.12, W * 0.95);
  glow.addColorStop(0, style.glow);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Raios de luz sutis a partir do topo central
  ctx.save();
  ctx.translate(W / 2, -H * 0.05);
  for (let i = -4; i <= 4; i += 1) {
    if (i === 0) continue;
    ctx.save();
    ctx.rotate(i * 0.16);
    const ray = ctx.createLinearGradient(0, 0, 0, H * 0.75);
    ray.addColorStop(0, `${style.deco}0.10)`);
    ray.addColorStop(1, `${style.deco}0)`);
    ctx.fillStyle = ray;
    ctx.beginPath();
    ctx.moveTo(-W * 0.018, 0);
    ctx.lineTo(W * 0.018, 0);
    ctx.lineTo(W * 0.055, H * 0.75);
    ctx.lineTo(-W * 0.055, H * 0.75);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Círculos concêntricos decorativos nos cantos inferiores
  for (const [cx, cy] of [[-W * 0.12, H * 1.02], [W * 1.12, H * 1.02]]) {
    for (let r = W * 0.16; r <= W * 0.52; r += W * 0.09) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = `${style.deco}0.13)`;
      ctx.lineWidth = Math.max(2, W * 0.0035);
      ctx.stroke();
    }
  }

  // Moldura fina interna
  const m = W * 0.032;
  ctx.strokeStyle = `${style.deco}0.45)`;
  ctx.lineWidth = Math.max(2, W * 0.003);
  roundRect(ctx, m, m, W - m * 2, H - m * 2, W * 0.028);
  ctx.stroke();
}

/* Desenha a foto na caixa (x, y, w, h) sem distorcer.
 * - zoom: 0,5–3. Com zoom >= 1 a foto cobre a caixa (cover); com zoom < 1
 *   ela encolhe e aparece inteira (contain) sobre um fundo desfocado da
 *   própria foto, para nunca ficar "só a cabeça cortada".
 * - posX/posY: 0–100, deslocam o enquadramento (50 = centro).
 * - cutout: foto com fundo recortado (transparente) — desenha a pessoa
 *   integrada ao fundo do cartaz, sem moldura, com sombra suave e base
 *   alinhada embaixo da caixa. */
function drawPhoto(ctx, img, x, y, w, h, { zoom = 1, posX = 50, posY = 50, accent, cutout = false } = {}) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;
  const z = Math.min(3, Math.max(0.5, zoom || 1));
  const px = Math.min(100, Math.max(0, posX ?? 50)) / 100;
  const py = Math.min(100, Math.max(0, posY ?? 50)) / 100;

  if (cutout) {
    // Pessoa recortada: contain na caixa, ancorada na base, com sombra.
    const scale = Math.min(w / iw, h / ih) * z;
    const dw = iw * scale;
    const dh = ih * scale;
    // Livre nos dois sentidos: arrastar move a pessoa para cima/baixo e
    // para os lados, inclusive um pouco além da caixa.
    const dx = x + (w - dw) / 2 + (px - 0.5) * w * 0.9;
    const dy = y + (h - dh) / 2 + (py - 0.5) * h * 1.1;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = w * 0.045;
    ctx.shadowOffsetY = w * 0.02;
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
    return;
  }

  const r = Math.min(w, h) * 0.09;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = w * 0.05;
  ctx.shadowOffsetY = w * 0.018;
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = '#111';
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundRect(ctx, x, y, w, h, r);
  ctx.clip();

  if (z < 1) {
    // Fundo desfocado da própria foto preenchendo a caixa.
    const coverScale = Math.max(w / iw, h / ih) * 1.15;
    const bw = iw * coverScale;
    const bh = ih * coverScale;
    try { ctx.filter = `blur(${Math.round(w * 0.03)}px) brightness(0.75)`; } catch { /* sem filtro */ }
    ctx.drawImage(img, x + (w - bw) / 2, y + (h - bh) / 2, bw, bh);
    ctx.filter = 'none';
  }

  const baseScale = z >= 1 ? Math.max(w / iw, h / ih) : Math.min(w / iw, h / ih);
  const scale = baseScale * z;
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = x + (w - dw) * px;
  const dy = y + (h - dh) * py;
  ctx.drawImage(img, dx, dy, dw, dh);

  // Degradê leve na base da foto para integrar ao fundo
  const fade = ctx.createLinearGradient(0, y + h * 0.72, 0, y + h);
  fade.addColorStop(0, 'rgba(0,0,0,0)');
  fade.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = fade;
  ctx.fillRect(x, y, w, h);
  ctx.restore();

  ctx.strokeStyle = accent;
  ctx.lineWidth = Math.max(3, w * 0.008);
  roundRect(ctx, x, y, w, h, r);
  ctx.stroke();
}


/* ---------- logomarca da igreja ---------- */

/* Prepara a logo anexada para o cartaz (canvas até ~512px):
 * - apara bordas brancas/transparentes;
 * - modo "circulo": recorta em círculo (selo) — ideal para logo circular
 *   com fundo branco quadrado, como a da maioria das igrejas;
 * - modo "transparente": pixels quase brancos viram transparentes, com
 *   transição suave na borda (se já houver transparência, ela é mantida);
 * - modo "original": só apara as bordas.
 * Retorna um canvas pronto para desenhar e para salvar em dataURL. */
export function prepareLogo(img, mode = 'circulo', max = 512) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return null;
  const scale = Math.min(1, max / Math.max(iw, ih));
  const w = Math.max(1, Math.round(iw * scale));
  const h = Math.max(1, Math.round(ih * scale));
  const src = document.createElement('canvas');
  src.width = w; src.height = h;
  const sctx = src.getContext('2d', { willReadFrequently: true });
  sctx.drawImage(img, 0, 0, w, h);

  let data;
  try {
    data = sctx.getImageData(0, 0, w, h);
  } catch {
    return src; // sem acesso aos pixels: usa como veio
  }
  const px = data.data;
  const isBorder = (i) => px[i + 3] < 16
    || (px[i] > 242 && px[i + 1] > 242 && px[i + 2] > 242);

  // Limpa o fundo conectado às bordas (branco/cinza claro uniforme, ex.:
  // faixa de print de tela no topo da logo) sem tocar no miolo da logo —
  // o disco branco interno de um selo é cercado pelo anel e fica intacto.
  const bgLike = (i) => {
    if (px[i + 3] < 16) return true;
    const mx = Math.max(px[i], px[i + 1], px[i + 2]);
    const mn = Math.min(px[i], px[i + 1], px[i + 2]);
    return mn > 175 && mx - mn < 28;
  };
  const visited = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x += 1) { stack.push(x, (h - 1) * w + x); }
  for (let y = 0; y < h; y += 1) { stack.push(y * w, y * w + w - 1); }
  while (stack.length) {
    const idx = stack.pop();
    if (visited[idx]) continue;
    visited[idx] = 1;
    const i = idx * 4;
    if (!bgLike(i)) continue;
    px[i] = 255; px[i + 1] = 255; px[i + 2] = 255; px[i + 3] = 255;
    const x = idx % w; const y = (idx - x) / w;
    if (x > 0) stack.push(idx - 1);
    if (x < w - 1) stack.push(idx + 1);
    if (y > 0) stack.push(idx - w);
    if (y < h - 1) stack.push(idx + w);
  }
  sctx.putImageData(data, 0, 0);

  // Caixa do conteúdo (ignora bordas brancas/transparentes e fileiras
  // quase vazias, ex.: uma linha preta na borda de um print de tela).
  const rowCount = new Array(h).fill(0);
  const colCount = new Array(w).fill(0);
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      if (!isBorder((y * w + x) * 4)) { rowCount[y] += 1; colCount[x] += 1; }
    }
  }
  const rowMin = Math.max(2, w * 0.01);
  const colMin = Math.max(2, h * 0.01);
  let minX = colCount.findIndex((c) => c >= colMin);
  let minY = rowCount.findIndex((c) => c >= rowMin);
  let maxX = w - 1 - [...colCount].reverse().findIndex((c) => c >= colMin);
  let maxY = h - 1 - [...rowCount].reverse().findIndex((c) => c >= rowMin);
  if (minX < 0) minX = 0;
  if (minY < 0) minY = 0;
  if (maxX < 0) { minX = 0; minY = 0; maxX = w - 1; maxY = h - 1; }
  const cw = maxX - minX + 1;
  const ch = maxY - minY + 1;

  if (mode === 'transparente') {
    // Branco -> transparente com rampa suave; cores e preto ficam.
    for (let i = 0; i < px.length; i += 4) {
      if (px[i + 3] === 0) continue;
      const whiteness = Math.min(px[i], px[i + 1], px[i + 2]);
      const t = Math.min(1, Math.max(0, (248 - whiteness) / 56));
      px[i + 3] = Math.round(px[i + 3] * t);
    }
    sctx.putImageData(data, 0, 0);
  }

  const out = document.createElement('canvas');
  if (mode === 'circulo') {
    const d = Math.min(cw, ch);
    out.width = d; out.height = d;
    const octx = out.getContext('2d');
    octx.beginPath();
    octx.arc(d / 2, d / 2, d / 2, 0, Math.PI * 2);
    octx.clip();
    octx.drawImage(src, minX + (cw - d) / 2, minY + (ch - d) / 2, d, d, 0, 0, d, d);
  } else {
    out.width = cw; out.height = ch;
    out.getContext('2d').drawImage(src, minX, minY, cw, ch, 0, 0, cw, ch);
  }
  return out;
}

/* Desenha a logo já preparada. `sizePct` = largura em % da largura do
 * cartaz. Posições de topo-centro/rodapé têm espaço reservado no layout
 * (ver drawPoster); cantos são sobrepostos dentro da moldura. */
function drawLogo(ctx, logo, W, H, u, { position, sizePct, topY, bottomY }) {
  const iw = logo.naturalWidth || logo.width;
  const ih = logo.naturalHeight || logo.height;
  if (!iw || !ih) return;
  const lw = W * (Math.min(45, Math.max(4, sizePct || 24)) / 100);
  const lh = lw * (ih / iw);
  const m = W * 0.055;
  let x = (W - lw) / 2;
  let y = topY;
  if (position === 'topo-esquerda') { x = m; y = m; }
  else if (position === 'topo-direita') { x = W - m - lw; y = m; }
  else if (position === 'rodape-centro') { y = bottomY - lh; }
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 18 * u;
  ctx.shadowOffsetY = 6 * u;
  ctx.drawImage(logo, x, y, lw, lh);
  ctx.restore();
}

export function formatPosterDate(dateValue) {
  if (!dateValue) return '';
  const [y, m, d] = dateValue.split('-').map(Number);
  if (!y || !m || !d) return dateValue;
  const date = new Date(y, m - 1, d);
  const text = date.toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long',
  });
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatPosterTime(timeValue) {
  if (!timeValue) return '';
  const [h, min] = timeValue.split(':');
  if (h === undefined) return timeValue;
  return min && min !== '00' ? `às ${Number(h)}h${min}` : `às ${Number(h)}h`;
}

/* Desenha o cartaz completo no canvas (tamanho real do formato).
 * Mede todos os blocos (logo, textos e foto) e, se não couber — caso
 * típico do formato quadrado com logo no topo — reduz proporcionalmente
 * fontes, logo e espaçamentos até caber TUDO dentro da moldura, sem
 * cortar data/hora nem local. Nos formatos altos, que já cabem, a
 * escala fica em 1 e o visual não muda. */
export function drawPoster(canvas, { form, style, format, photo, photoCutout = false, logo = null }) {
  const W = format.width;
  const H = format.height;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const u = W / 1080; // unidade proporcional
  const margin = 78 * u;
  const maxWidth = W - margin * 2;
  const tall = H / W > 1.3;

  // Logomarca: altura limitada em relação ao formato (no quadrado, uma
  // logo de 45% da largura ocuparia quase metade da altura).
  const logoPos = form.logoPosicao || 'topo-centro';
  let logoPct = Math.min(45, Math.max(10, form.logoTamanho || 24));
  let logoH = 0;
  if (logo) {
    const liw = logo.naturalWidth || logo.width;
    const lih = logo.naturalHeight || logo.height;
    if (liw && lih) {
      logoH = W * (logoPct / 100) * (lih / liw);
      const maxLogoH = H * (tall ? 0.26 : 0.19);
      if (logoH > maxLogoH) {
        logoPct *= maxLogoH / logoH;
        logoH = maxLogoH;
      }
    }
  }

  /* Mede o layout com uma escala `s` aplicada a fontes, logo e espaços.
   * Retorna tudo que o desenho precisa. */
  const measure = (s) => {
    const logoTopY = (tall ? 64 : 40) * u * s;
    const logoBottomY = H - (tall ? 64 : 40) * u * s;
    let topPad = (tall ? 120 : 58) * u * s;
    let bottomPad = (tall ? 110 : 54) * u * s;
    if (logoH && logoPos === 'topo-centro') topPad = logoTopY + logoH * s + 34 * u * s;
    if (logoH && logoPos === 'rodape-centro') {
      bottomPad = (H - logoBottomY) + logoH * s + 34 * u * s;
    }
    // No quadrado, logo de canto também reserva espaço para não cobrir
    // a chamada/título (nos formatos altos ela segue sobreposta).
    if (logoH && !tall && (logoPos === 'topo-esquerda' || logoPos === 'topo-direita')) {
      topPad = Math.max(topPad, W * 0.055 + logoH * s + 24 * u * s);
    }

    const chamadaH = form.chamada?.trim() ? 98 * u * s : 0;

    const theme = form.tema?.trim() || 'Tema da mensagem';
    const title = fitFont(ctx, theme, {
      maxWidth, maxSize: (tall ? 104 : 92) * u * s, minSize: 34 * u * s, maxLines: 3,
    });
    const titleH = title.lines.length * title.size * 1.12 + 22 * u * s;

    let verse = null;
    let verseH = 0;
    if (form.versiculo?.trim()) {
      verse = fitFont(ctx, `“${form.versiculo.trim()}”`, {
        maxWidth: maxWidth * 0.92, maxSize: 40 * u * s, minSize: 22 * u * s, maxLines: 2,
        weight: 500, style: 'italic',
      });
      verseH = verse.lines.length * verse.size * 1.3 + 18 * u * s;
    }

    let name = null;
    let nameH = 0;
    if (form.nome?.trim()) {
      name = fitFont(ctx, form.nome.trim(), {
        maxWidth, maxSize: 62 * u * s, minSize: 26 * u * s, maxLines: 2, weight: 800,
      });
      nameH = 44 * u * s + name.lines.length * name.size * 1.15 + 26 * u * s;
    }

    const when = [formatPosterDate(form.data), formatPosterTime(form.hora)]
      .filter(Boolean).join('  •  ');
    let whenFit = null;
    let pillH = 0;
    let pillW = 0;
    if (when) {
      whenFit = fitFont(ctx, when, {
        maxWidth: maxWidth * 0.94, maxSize: 46 * u * s, minSize: 23 * u * s, maxLines: 2, weight: 800,
      });
      ctx.font = `800 ${whenFit.size}px ${FONT}`;
      pillW = Math.min(maxWidth,
        Math.max(...whenFit.lines.map((l) => ctx.measureText(l).width)) + 72 * u * s);
      pillH = whenFit.lines.length * whenFit.size * 1.25 + 34 * u * s + 30 * u * s;
    }

    let place = null;
    let placeH = 0;
    if (form.local?.trim()) {
      place = fitFont(ctx, `📍 ${form.local.trim()}`, {
        maxWidth, maxSize: 42 * u * s, minSize: 22 * u * s, maxLines: 2, weight: 600,
      });
      placeH = place.lines.length * place.size * 1.3;
    }

    const textH = chamadaH + titleH + verseH + nameH + pillH + placeH;
    const photoGap = photo ? 40 * u * s : 0;
    const minPhotoH = photo ? (tall ? 300 : 230) * u : 0;
    const total = topPad + bottomPad + textH + photoGap + minPhotoH;
    return {
      s, logoTopY, logoBottomY, topPad, bottomPad,
      title, verse, name, whenFit, pillH, pillW, place,
      textH, photoGap, minPhotoH, total,
    };
  };

  // Reduz a escala até caber (fontes quebram de linha de forma não
  // linear, por isso algumas iterações).
  let layout = measure(1);
  for (let i = 0; i < 8 && layout.total > H; i += 1) {
    layout = measure(layout.s * (H / layout.total) * 0.995);
  }
  const {
    s, logoTopY, logoBottomY, topPad, bottomPad,
    title, verse, name, whenFit, pillH, pillW, place, textH, photoGap,
  } = layout;

  const available = H - topPad - bottomPad - textH;
  let photoH = 0;
  let spacer = 0;
  if (photo) {
    const desired = H * (tall ? 0.40 : 0.42);
    // A foto usa o que sobra; se mesmo assim faltar, ela encolhe —
    // os textos (data/local) nunca são cortados.
    photoH = Math.max(110 * u, Math.min(desired, available - photoGap));
    spacer = Math.max(0, available - photoH - photoGap) / 2;
  } else {
    spacer = Math.max(0, available) / 2;
  }

  drawBackground(ctx, W, H, style);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  /* ---- desenho ---- */
  let y = topPad + spacer * 0.4;

  if (form.chamada?.trim()) {
    ctx.fillStyle = style.accent;
    ctx.font = `700 ${34 * u * s}px ${FONT}`;
    const label = form.chamada.trim().toUpperCase();
    ctx.fillText(label.split('').join('  '), W / 2, y, maxWidth);
    y += 58 * u * s;
    const lineW = 190 * u * s;
    ctx.strokeStyle = style.accent;
    ctx.lineWidth = 3 * u * s;
    ctx.beginPath();
    ctx.moveTo(W / 2 - lineW, y);
    ctx.lineTo(W / 2 - 20 * u * s, y);
    ctx.moveTo(W / 2 + 20 * u * s, y);
    ctx.lineTo(W / 2 + lineW, y);
    ctx.stroke();
    ctx.save();
    ctx.translate(W / 2, y);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = style.accent;
    const d = 11 * u * s;
    ctx.fillRect(-d / 2, -d / 2, d, d);
    ctx.restore();
    y += 40 * u * s;
  }

  ctx.fillStyle = style.text;
  ctx.font = `800 ${title.size}px ${FONT}`;
  for (const line of title.lines) {
    ctx.fillText(line, W / 2, y);
    y += title.size * 1.12;
  }
  y += 22 * u * s;

  if (verse) {
    ctx.fillStyle = style.sub;
    ctx.font = `italic 500 ${verse.size}px ${FONT}`;
    for (const line of verse.lines) {
      ctx.fillText(line, W / 2, y);
      y += verse.size * 1.3;
    }
    y += 18 * u * s;
  }

  if (photo) {
    const photoW = W * (photoCutout ? 0.92 : tall ? 0.80 : 0.84);
    drawPhoto(ctx, photo, (W - photoW) / 2, y, photoW, photoH, {
      zoom: form.zoom || 1,
      posX: form.posX ?? 50,
      posY: form.posY ?? 50,
      accent: style.accent,
      cutout: photoCutout,
    });
    y += photoH + photoGap + spacer * 0.6;
  } else {
    y += spacer * 0.6;
  }

  if (name) {
    ctx.fillStyle = style.accent;
    ctx.font = `600 ${30 * u * s}px ${FONT}`;
    ctx.fillText('MINISTRAÇÃO', W / 2, y, maxWidth);
    y += 44 * u * s;
    ctx.fillStyle = style.text;
    ctx.font = `800 ${name.size}px ${FONT}`;
    for (const line of name.lines) {
      ctx.fillText(line, W / 2, y);
      y += name.size * 1.15;
    }
    y += 26 * u * s;
  }

  if (whenFit) {
    const h = pillH - 30 * u * s;
    roundRect(ctx, (W - pillW) / 2, y, pillW, h, h / 2);
    ctx.fillStyle = style.accent;
    ctx.fill();
    ctx.fillStyle = style.id === 'branco-clean' ? '#ffffff' : '#141414';
    ctx.font = `800 ${whenFit.size}px ${FONT}`;
    let ty = y + 17 * u * s;
    for (const line of whenFit.lines) {
      ctx.fillText(line, W / 2, ty);
      ty += whenFit.size * 1.25;
    }
    y += pillH;
  }

  if (place) {
    ctx.fillStyle = style.sub;
    ctx.font = `600 ${place.size}px ${FONT}`;
    for (const line of place.lines) {
      ctx.fillText(line, W / 2, y);
      y += place.size * 1.3;
    }
  }

  if (logo && logoH) {
    drawLogo(ctx, logo, W, H, u, {
      position: logoPos, sizePct: logoPct * s,
      topY: logoTopY, bottomY: logoBottomY,
    });
  }
}
