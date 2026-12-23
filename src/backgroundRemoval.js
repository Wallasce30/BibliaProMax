/* Remoção de fundo da foto do pregador, 100% no aparelho.
 *
 * Usa o MediaPipe Image Segmenter (modelo "selfie segmenter" do Google,
 * licença Apache-2.0), carregado sob demanda via CDN apenas quando o
 * usuário anexa uma foto — por isso não pesa o carregamento inicial do app.
 * Na primeira vez o navegador baixa a biblioteca + o modelo (poucos MB);
 * depois fica em cache. A FOTO nunca é enviada para nenhum servidor:
 * todo o processamento acontece localmente (WASM/WebGL no aparelho).
 *
 * Retorna um <canvas> com a pessoa recortada (fundo transparente), já
 * cortado na caixa da pessoa, pronto para desenhar no cartaz.
 * Lança erro se não conseguir — quem chama mantém a foto original.
 */

const TASKS_VISION_VERSION = '0.10.14';
const CDN = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${TASKS_VISION_VERSION}`;
const MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite';

let segmenterPromise = null;

async function loadSegmenter(onProgress) {
  if (!segmenterPromise) {
    segmenterPromise = (async () => {
      onProgress?.('Baixando o recortador de fundo (só na primeira vez)…');
      // Import dinâmico direto do CDN: nada disso entra no bundle do app.
      const vision = await import(/* @vite-ignore */ `${CDN}/vision_bundle.mjs`);
      const fileset = await vision.FilesetResolver.forVisionTasks(`${CDN}/wasm`);
      const segmenter = await vision.ImageSegmenter.createFromOptions(fileset, {
        baseOptions: { modelAssetPath: MODEL_URL },
        runningMode: 'IMAGE',
        outputCategoryMask: true,
        outputConfidenceMasks: false,
      });
      return segmenter;
    })().catch((err) => {
      segmenterPromise = null; // permite tentar de novo
      throw err;
    });
  }
  return segmenterPromise;
}

/* Reduz a foto para no máximo `max` px no maior lado (segmentação mais
 * rápida e leve em celular), sem distorcer. */
function downscale(img, max = 1024) {
  const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.getContext('2d').drawImage(img, 0, 0, w, h);
  return canvas;
}

/**
 * Recorta o fundo de uma HTMLImageElement.
 * @returns {Promise<HTMLCanvasElement>} pessoa com fundo transparente,
 *          cortada na caixa delimitadora (com pequena margem).
 */
export async function removePhotoBackground(img, onProgress) {
  const segmenter = await loadSegmenter(onProgress);
  onProgress?.('Recortando o fundo da foto…');

  const source = downscale(img);
  const { width: w, height: h } = source;

  const result = segmenter.segment(source);
  const mask = result.categoryMask;
  if (!mask) throw new Error('O recortador não devolveu a máscara.');
  const categories = mask.getAsUint8Array(); // selfie segmenter: 0 = pessoa, 255 = fundo
  const maskW = mask.width;
  const maskH = mask.height;

  // Monta a máscara alfa (branco = pessoa) e acha a caixa da pessoa.
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = maskW;
  maskCanvas.height = maskH;
  const maskCtx = maskCanvas.getContext('2d');
  const maskData = maskCtx.createImageData(maskW, maskH);
  let minX = maskW; let minY = maskH; let maxX = -1; let maxY = -1;
  let personPixels = 0;
  for (let i = 0; i < categories.length; i += 1) {
    const isPerson = categories[i] === 0;
    const o = i * 4;
    maskData.data[o] = 255;
    maskData.data[o + 1] = 255;
    maskData.data[o + 2] = 255;
    maskData.data[o + 3] = isPerson ? 255 : 0;
    if (isPerson) {
      personPixels += 1;
      const x = i % maskW;
      const y = Math.floor(i / maskW);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  mask.close?.();
  result.close?.();

  // Se quase nada (ou quase tudo) foi detectado como pessoa, o recorte
  // não é confiável: melhor manter a foto original.
  const ratio = personPixels / categories.length;
  if (maxX < 0 || ratio < 0.02 || ratio > 0.98) {
    throw new Error('Não consegui identificar a pessoa na foto.');
  }
  maskCtx.putImageData(maskData, 0, 0);

  // Suaviza a borda da máscara (evita serrilhado) desenhando-a um pouco
  // borrada sobre a foto, usando composite "destination-in".
  const cut = document.createElement('canvas');
  cut.width = w;
  cut.height = h;
  const cutCtx = cut.getContext('2d');
  cutCtx.drawImage(source, 0, 0);
  cutCtx.globalCompositeOperation = 'destination-in';
  try {
    cutCtx.filter = `blur(${Math.max(1, Math.round(w / 512))}px)`;
  } catch { /* filtro não suportado: segue sem suavizar */ }
  cutCtx.drawImage(maskCanvas, 0, 0, w, h);
  cutCtx.filter = 'none';
  cutCtx.globalCompositeOperation = 'source-over';

  // Corta na caixa da pessoa (convertendo da escala da máscara), com margem.
  const sx = w / maskW;
  const sy = h / maskH;
  const padX = (maxX - minX) * 0.04 * sx;
  const padY = (maxY - minY) * 0.03 * sy;
  const cx = Math.max(0, Math.floor(minX * sx - padX));
  const cy = Math.max(0, Math.floor(minY * sy - padY));
  const cw = Math.min(w - cx, Math.ceil((maxX - minX + 1) * sx + padX * 2));
  const ch = Math.min(h - cy, Math.ceil((maxY - minY + 1) * sy + padY * 2));

  const out = document.createElement('canvas');
  out.width = Math.max(1, cw);
  out.height = Math.max(1, ch);
  out.getContext('2d').drawImage(cut, cx, cy, cw, ch, 0, 0, cw, ch);
  return out;
}
