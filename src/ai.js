/* IA integrada do Assistente Ministerial.
 *
 * O app é um site estático (GitHub Pages), sem backend: nenhuma chave fica
 * no código. Dois provedores:
 *  - "gratuito": Kilo Gateway (modelos :free, sem chave e sem cadastro),
 *    com a Pollinations Classic API como reserva. São serviços gratuitos
 *    de terceiros: podem ter limites de uso e instabilidade.
 *  - "gemini": chave gratuita do próprio usuário (Google AI Studio),
 *    guardada somente no localStorage do dispositivo e enviada apenas
 *    para a API do Google, no header x-goog-api-key.
 */

const TIMEOUT_MS = 90_000;

export const DEFAULT_AI_SETTINGS = { provider: 'gratuito', geminiKey: '' };

const SYSTEM_PROMPT = [
  'Você é um assistente ministerial experiente que ajuda pastores e pregadores brasileiros',
  'a preparar sermões e estudos bíblicos fiéis às Escrituras.',
  'Regras obrigatórias:',
  '- Seja fiel ao texto bíblico e ao seu contexto; não force o texto a dizer o que ele não diz.',
  '- NUNCA invente versículos, citações ou referências. Use somente referências bíblicas reais e conhecidas.',
  '- Se não tiver certeza do texto exato de um versículo, cite apenas a referência (livro, capítulo e versículo), sem transcrever.',
  '- Linguagem pastoral, clara e prática, em português brasileiro.',
  '- Responda SOMENTE com JSON válido, sem comentários e sem cercas de código (nada de ```).',
].join('\n');

/* ---------- chamada aos provedores ---------- */

function friendlyHttpError(status, retryAfter, provider) {
  if (status === 402 || status === 429) {
    const wait = retryAfter ? ` Aguarde cerca de ${retryAfter} segundos e tente de novo.` : ' Aguarde um pouco e tente de novo.';
    return new Error(
      provider === 'gratuito'
        ? `Limite do serviço gratuito atingido.${wait} Para gerar sem essa espera, configure sua chave gratuita do Gemini na aba IA.`
        : `Limite da sua chave do Gemini atingido.${wait}`,
    );
  }
  if (status === 400 && provider === 'gemini') {
    return new Error('O Google recusou o pedido. Confira se a chave do Gemini foi colada corretamente na aba IA.');
  }
  if ((status === 401 || status === 403) && provider === 'gemini') {
    return new Error('Chave do Gemini inválida ou sem permissão. Gere uma nova chave gratuita no Google AI Studio e cole na aba IA.');
  }
  return new Error(`O serviço de IA respondeu com erro (${status}). Tente novamente em alguns instantes.`);
}

async function fetchWithTimeout(url, options) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('A IA demorou demais para responder (mais de 90 segundos). Tente de novo — no modo gratuito isso pode acontecer em horários de pico.');
    }
    throw new Error('Não foi possível conectar ao serviço de IA. Confira sua internet e tente de novo.');
  } finally {
    clearTimeout(timer);
  }
}

async function callOpenAICompatible(url, model, prompt) {
  const response = await fetchWithTimeout(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
    }),
  });
  if (!response.ok) {
    const err = friendlyHttpError(response.status, response.headers.get('retry-after'), 'gratuito');
    err.status = response.status;
    throw err;
  }
  const data = await response.json().catch(() => null);
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error('A IA respondeu vazia. Tente gerar novamente.');
  return text;
}

async function callFree(prompt) {
  // Kilo Gateway: modelos gratuitos sem chave/cadastro (CORS liberado).
  try {
    return await callOpenAICompatible(
      'https://api.kilo.ai/api/gateway/v1/chat/completions',
      'kilo-auto/free',
      prompt,
    );
  } catch (kiloErr) {
    // Reserva: Pollinations Classic API (também sem chave).
    try {
      return await callOpenAICompatible(
        'https://text.pollinations.ai/openai',
        'gpt-oss',
        prompt,
      );
    } catch {
      throw kiloErr;
    }
  }
}

async function callGemini(prompt, apiKey) {
  if (!apiKey?.trim()) {
    throw new Error('Você escolheu o Gemini, mas ainda não colou sua chave. Cole a chave gratuita na configuração da aba IA ou volte para o modo gratuito.');
  }
  const response = await fetchWithTimeout(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey.trim(),
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 8192,
          responseMimeType: 'application/json',
        },
      }),
    },
  );
  if (!response.ok) {
    throw friendlyHttpError(response.status, response.headers.get('retry-after'), 'gemini');
  }
  const data = await response.json().catch(() => null);
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('');
  if (!text) throw new Error('O Gemini respondeu vazio. Tente gerar novamente.');
  return text;
}

/** Gera texto com o provedor escolhido nas configurações. */
export async function generateWithAI(settings, prompt) {
  if (settings?.provider === 'gemini') return callGemini(prompt, settings.geminiKey);
  return callFree(prompt);
}

/* ---------- parse tolerante de JSON ---------- */

export function parseLooseJSON(raw) {
  if (!raw) return null;
  let text = String(raw).trim();
  // Remove cercas de código ```json ... ```
  text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  try {
    return JSON.parse(text);
  } catch {
    // Tenta recortar do primeiro { ao último }
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(text.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

const asText = (value) => (typeof value === 'string' ? value.trim() : '');
const asList = (value) => {
  if (Array.isArray(value)) return value.map(asText).filter(Boolean);
  const single = asText(value);
  return single ? [single] : [];
};

/* ---------- gerador de esboço de pregação ---------- */

export function sermonPrompt({ theme, baseText, audience, duration, style, notes }) {
  return [
    'Monte um esboço completo de pregação com os dados abaixo.',
    theme && `Tema: ${theme}`,
    baseText && `Texto base: ${baseText}`,
    audience && `Público-alvo: ${audience}`,
    duration && `Duração estimada da mensagem: ${duration}`,
    style && `Estilo de pregação: ${style}`,
    notes && `Observações do pregador: ${notes}`,
    '',
    'Responda somente com JSON válido neste formato exato:',
    '{',
    '  "titulo": "título sugerido da mensagem",',
    '  "textoBase": "referência bíblica principal",',
    '  "introducao": "introdução que desperta atenção e apresenta o tema (1 parágrafo)",',
    '  "contextoHistorico": "contexto histórico desenvolvido (1 a 2 parágrafos): autor, destinatários, época, situação política/social/religiosa e o que acontecia ao redor do texto",',
    '  "contextoGeografico": "contexto geográfico desenvolvido (1 a 2 parágrafos): lugares citados ou envolvidos, região, distâncias, relevo, clima, rotas e como a geografia ajuda a entender o texto",',
    '  "contextoTeologico": "contexto teológico desenvolvido (1 a 2 parágrafos): temas doutrinários do trecho, relação com o restante da Bíblia, como o texto aponta para Cristo e os cuidados de interpretação",',
    '  "pontos": [',
    '    {',
    '      "titulo": "título do ponto",',
    '      "explicacao": "explicação breve e fiel ao texto",',
    '      "subpontos": ["subponto 1", "subponto 2"],',
    '      "referencias": ["referência bíblica real de apoio"]',
    '    }',
    '  ],',
    '  "ilustracao": "uma ilustração sugerida (história, analogia ou exemplo do dia a dia)",',
    '  "aplicacao": "aplicação prática para a vida dos ouvintes",',
    '  "conclusao": "conclusão com apelo à resposta",',
    '  "oracao": "oração final curta"',
    '}',
    '',
    'Use de 3 a 5 pontos principais, na ordem natural do texto/tema.',
    'Cada ponto deve ter explicação breve, 1 a 3 subpontos e referências bíblicas reais de apoio (só a referência, sem transcrever versículos de memória).',
    'Desenvolva bem os três contextos (histórico, geográfico e teológico): são parte importante do esboço.',
    'Precisão máxima: use somente dados históricos e geográficos bem estabelecidos e o consenso dos estudiosos.',
    'NUNCA invente datas, nomes, lugares, distâncias ou costumes. Se algo for incerto ou debatido, diga isso explicitamente em vez de afirmar.',
    'Distinga o que o texto diz do que é interpretação ou tradição posterior.',
    'Nos demais campos, seja claro e direto, sem enrolação.',
  ]
    .filter(Boolean)
    .join('\n');
}

/** Converte a resposta da IA para o formato de esboço do app. */
export function normalizeAISermon(raw, form) {
  const data = parseLooseJSON(raw);
  if (!data) {
    // Fallback: texto puro vira um ponto + conclusão, para nada se perder.
    return {
      title: form.theme ? `Mensagem: ${form.theme}` : 'Esboço gerado com IA',
      theme: form.theme || '',
      baseText: form.baseText || '',
      intro: '',
      historicalContext: '', geographicalContext: '', theologicalContext: '',
      points: [String(raw).trim()],
      illustration: '',
      application: '',
      conclusion: '',
      prayer: '',
      aiGenerated: true,
    };
  }
  const points = (Array.isArray(data.pontos) ? data.pontos : []).map((point) => {
    if (typeof point === 'string') return point.trim();
    const lines = [];
    if (asText(point?.titulo)) lines.push(asText(point.titulo));
    if (asText(point?.explicacao)) lines.push(asText(point.explicacao));
    asList(point?.subpontos).forEach((sub) => lines.push(`• ${sub}`));
    const refs = asList(point?.referencias);
    if (refs.length) lines.push(`Referências: ${refs.join('; ')}`);
    return lines.join('\n');
  }).filter(Boolean);

  return {
    title: asText(data.titulo) || (form.theme ? `Mensagem: ${form.theme}` : 'Esboço gerado com IA'),
    theme: form.theme || '',
    baseText: asText(data.textoBase) || form.baseText || '',
    intro: asText(data.introducao),
    historicalContext: asText(data.contextoHistorico),
    geographicalContext: asText(data.contextoGeografico),
    theologicalContext: asText(data.contextoTeologico),
    points: points.length ? points : ['(A IA não retornou pontos — edite este esboço e monte os pontos.)'],
    illustration: asText(data.ilustracao),
    application: asText(data.aplicacao),
    conclusion: asText(data.conclusao),
    prayer: asText(data.oracao),
    aiGenerated: true,
  };
}

/* ---------- assistente de exegese ---------- */

export function exegesisPrompt({ reference, text }) {
  return [
    'Faça uma análise exegética breve e fiel do trecho bíblico abaixo.',
    `Referência: ${reference}`,
    text && `Texto (colado pelo usuário):\n${text.slice(0, 4000)}`,
    '',
    'Responda somente com JSON válido neste formato exato:',
    '{',
    '  "contexto": "contexto histórico e literário: autor, destinatários, situação e o que vem antes/depois",',
    '  "palavrasChave": "palavras-chave no hebraico/grego original, com transliteração, significado e nuances",',
    '  "estrutura": "como o trecho se divide e a ideia central de cada parte",',
    '  "aplicacao": "aplicação prática fiel ao texto para hoje",',
    '  "oracao": "oração curta a partir do texto"',
    '}',
    '',
    'Seja conciso e honesto: se algo for incerto ou debatido entre estudiosos, diga isso.',
    'Não invente dados históricos nem transcreva versículos de memória; cite só referências reais.',
  ]
    .filter(Boolean)
    .join('\n');
}

/** Converte a resposta da IA para os campos do estudo de exegese. */
export function normalizeAIExegesis(raw) {
  const data = parseLooseJSON(raw);
  if (!data) {
    return { context: '', keywords: '', structure: String(raw).trim(), application: '', prayer: '' };
  }
  return {
    context: asText(data.contexto),
    keywords: asText(data.palavrasChave),
    structure: asText(data.estrutura),
    application: asText(data.aplicacao),
    prayer: asText(data.oracao),
  };
}

/* ---------- devocional do versículo do dia ---------- */

export function devotionalPrompt({ ref, text }) {
  return `Você é um pastor e escritor devocional brasileiro. Escreva um devocional curto e edificante a partir deste versículo:

"${text}" (${ref})

Responda SOMENTE com um JSON válido, sem cercas de código, neste formato:
{"titulo": "título curto e inspirador", "reflexao": "reflexão de 2 parágrafos curtos, linguagem simples e pastoral, fiel ao sentido do texto, sem inventar fatos nem outros versículos", "aplicacao": "uma aplicação prática para o dia de hoje, em 1 ou 2 frases", "oracao": "oração curta de 3 ou 4 frases, em primeira pessoa"}

Escreva em português brasileiro. Não prometa prosperidade nem milagres garantidos.`;
}

export function normalizeDevotional(raw) {
  const data = parseLooseJSON(raw);
  if (!data) return null;
  const dev = {
    titulo: asText(data.titulo),
    reflexao: asText(data.reflexao),
    aplicacao: asText(data.aplicacao),
    oracao: asText(data.oracao),
  };
  return dev.reflexao ? dev : null;
}
