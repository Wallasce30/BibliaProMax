/* Novas telas do Assistente Ministerial:
 * Bíblia completa (API Bolls), voz, dicionário bíblico com IA e planner ministerial.
 * Tudo que é do usuário fica no localStorage do dispositivo. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { BOOKS } from './data.js';
import { Icon } from './icons.jsx';
import { generateWithAI, parseLooseJSON } from './ai.js';

/* ---------- utilidades locais ---------- */

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* armazenamento cheio/indisponível */
    }
  }, [key, value]);
  return [value, setValue];
}

const newId = () =>
  window.crypto?.randomUUID ? window.crypto.randomUUID() : `id-${Date.now()}-${Math.random()}`;

const normalize = (s) =>
  (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const stripHtml = (html) => {
  const text = String(html || '').replace(/<[^>]*>/g, ' ');
  const el = document.createElement('textarea');
  el.innerHTML = text;
  return el.value.replace(/\s+/g, ' ').trim();
};

/* ---------- voz: ditar e ouvir ---------- */

export const voiceInputSupported = () =>
  typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition);

export function MicButton({ onText, label = 'Ditar por voz' }) {
  const [listening, setListening] = useState(false);
  const recRef = useRef(null);

  if (!voiceInputSupported()) return null;

  const toggle = () => {
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new Recognition();
    rec.lang = 'pt-BR';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (event) => {
      const text = event.results?.[0]?.[0]?.transcript?.trim();
      if (text) onText(text);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  };

  return (
    <button
      type="button"
      className={listening ? 'btn mic listening' : 'btn mic'}
      onClick={toggle}
      aria-pressed={listening}
      title={label}
    >
      {listening ? <><Icon name="stop" size={15} /> Ouvindo… toque para parar</> : <><Icon name="mic" size={16} /> Ditar</>}
    </button>
  );
}

export function speakText(text) {
  if (!('speechSynthesis' in window)) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'pt-BR';
  const voice = window.speechSynthesis
    .getVoices()
    .find((v) => v.lang?.toLowerCase().startsWith('pt'));
  if (voice) utterance.voice = voice;
  utterance.rate = 0.98;
  window.speechSynthesis.speak(utterance);
  return true;
}

export const stopSpeaking = () => {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
};

/* ---------- Bíblia completa (ARC e ARA via API Bolls) ---------- */

export const BIBLE_VERSIONS = [
  { id: 'ARC09', label: 'ARC — Almeida Revista e Corrigida' },
  { id: 'ARA', label: 'ARA — Almeida Revista e Atualizada' },
];

const MARK_COLORS = [
  { id: 'amarelo', label: 'Amarelo', bg: 'rgba(245, 197, 66, 0.35)' },
  { id: 'verde', label: 'Verde', bg: 'rgba(74, 222, 128, 0.32)' },
  { id: 'azul', label: 'Azul', bg: 'rgba(96, 165, 250, 0.35)' },
  { id: 'rosa', label: 'Rosa', bg: 'rgba(244, 114, 182, 0.35)' },
  { id: 'roxo', label: 'Roxo', bg: 'rgba(192, 132, 252, 0.38)' },
];

export function BibleReader({ onStudy, onSermon }) {
  const [pos, setPos] = useLocalStorage('bep:biblePos', { version: 'ARA', book: 42, chapter: 1 });
  const [cache, setCache] = useLocalStorage('bep:bibleCache', {});
  const [marks, setMarks] = useLocalStorage('bep:bibleMarks', {});
  const [favs, setFavs] = useLocalStorage('bep:bibleFavs', {});
  const [fontSize, setFontSize] = useLocalStorage('bep:bibleFont', 18);
  const [verses, setVerses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [showFavs, setShowFavs] = useState(false);

  if (pos.version === 'ARC') pos.version = 'ARC09'; // código antigo salvo no aparelho
  if (pos.version === 'NVI') pos.version = 'ARA'; // NVI removida (editora bloqueou a fonte)
  const book = BOOKS[pos.book] || BOOKS[0];
  const chapter = Math.min(Math.max(1, pos.chapter), book.chapters);
  const cacheKey = `${pos.version}:${pos.book + 1}:${chapter}`;
  const reference = `${book.name} ${chapter}`;

  useEffect(() => {
    let cancelled = false;
    setSelected(null);
    const cached = cache[cacheKey];
    if (cached?.length) {
      setVerses(cached);
      setError('');
      return undefined;
    }
    setLoading(true);
    setError('');
    fetch(`https://bolls.life/get-text/${pos.version}/${pos.book + 1}/${chapter}/`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        const list = (Array.isArray(data) ? data : []).map((v) => ({
          verse: v.verse,
          text: stripHtml(v.text),
        })).filter((v) => v.text);
        if (!list.length) throw new Error('vazio');
        setVerses(list);
        setCache((prev) => {
          const next = { ...prev, [cacheKey]: list };
          const keys = Object.keys(next);
          // Mantém no máximo ~80 capítulos em cache para não estourar o armazenamento.
          while (keys.length > 80) delete next[keys.shift()];
          return next;
        });
      })
      .catch(() => {
        if (!cancelled) {
          setVerses([]);
          setError('Não foi possível carregar este capítulo. Confira sua internet e tente de novo — capítulos já lidos ficam salvos para reler offline.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey]);

  const goChapter = (delta) => {
    let nextBook = pos.book;
    let nextChapter = chapter + delta;
    if (nextChapter > book.chapters) {
      if (nextBook >= BOOKS.length - 1) return;
      nextBook += 1;
      nextChapter = 1;
    } else if (nextChapter < 1) {
      if (nextBook <= 0) return;
      nextBook -= 1;
      nextChapter = BOOKS[nextBook].chapters;
    }
    setPos({ ...pos, book: nextBook, chapter: nextChapter });
    window.scrollTo({ top: 0 });
  };

  const verseKey = (verse) => `${pos.version}:${pos.book + 1}:${chapter}:${verse}`;
  const selectedVerse = verses.find((v) => v.verse === selected);
  const favList = Object.entries(favs).map(([key, fav]) => ({ key, ...fav }));
  const searchNorm = normalize(search.trim());
  const matchCount = searchNorm
    ? verses.filter((v) => normalize(v.text).includes(searchNorm)).length
    : 0;

  const toggleFav = (verse) => {
    const key = verseKey(verse.verse);
    setFavs((prev) => {
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = { ref: `${reference}:${verse.verse}`, text: verse.text, version: pos.version };
      return next;
    });
  };

  return (
    <>
      <div className="page-head">
        <h1 className="page-title with-icon"><span className="title-icon"><Icon name="book" size={22} /></span> Bíblia</h1>
        <span className="badge">{pos.version}</span>
      </div>

      <section className="card form">
        <div className="form-grid">
          <label>
            Versão
            <select
              value={pos.version}
              onChange={(e) => setPos({ ...pos, version: e.target.value })}
            >
              {BIBLE_VERSIONS.map((v) => (
                <option key={v.id} value={v.id}>{v.label}</option>
              ))}
            </select>
          </label>
          <label>
            Livro
            <select
              value={pos.book}
              onChange={(e) => setPos({ ...pos, book: Number(e.target.value), chapter: 1 })}
            >
              {BOOKS.map((b, i) => (
                <option key={b.name} value={i}>{b.name}</option>
              ))}
            </select>
          </label>
          <label>
            Capítulo
            <select
              value={chapter}
              onChange={(e) => setPos({ ...pos, chapter: Number(e.target.value) })}
            >
              {Array.from({ length: book.chapters }, (_, i) => i + 1).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Buscar neste capítulo
          <input
            value={search}
            placeholder="Ex.: amor, fé, graça…"
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        {searchNorm && (
          <p className="hint">
            {matchCount === 0
              ? 'Nenhum versículo com esse termo neste capítulo.'
              : `${matchCount} ${matchCount === 1 ? 'versículo encontrado' : 'versículos encontrados'} (destacados abaixo).`}
          </p>
        )}
        <div className="row">
          <button type="button" className="btn" onClick={() => setFontSize(Math.max(15, fontSize - 1))}>A−</button>
          <button type="button" className="btn" onClick={() => setFontSize(Math.min(24, fontSize + 1))}>A+</button>
          <button type="button" className="btn" onClick={() => setShowFavs(!showFavs)}>
            ⭐ Favoritos ({favList.length})
          </button>
        </div>
      </section>

      {showFavs && (
        <section className="card">
          <h2>⭐ Versículos favoritos</h2>
          {favList.length === 0 ? (
            <p className="hint">Toque num versículo e depois em “Favoritar” para guardar aqui.</p>
          ) : (
            <ul className="recent">
              {favList.map((fav) => (
                <li key={fav.key} className="fav-item">
                  <span><strong>{fav.ref}</strong> ({fav.version}) — {fav.text}</span>
                  <button
                    type="button"
                    className="btn ghost"
                    onClick={() => setFavs((prev) => {
                      const next = { ...prev };
                      delete next[fav.key];
                      return next;
                    })}
                  >
                    Remover
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section className="card bible-text" aria-label={`Texto de ${reference}`}>
        <h2>{reference} <small>({pos.version})</small></h2>
        {loading && <p className="hint">Carregando capítulo…</p>}
        {error && (
          <>
            <p className="ai-error" role="alert">{error}</p>
            <button type="button" className="btn" onClick={() => setPos({ ...pos })}>Tentar de novo</button>
          </>
        )}
        {!loading && !error && (
          <div style={{ fontSize: `${fontSize}px` }}>
            {verses.map((v) => {
              const mark = MARK_COLORS.find((c) => c.id === marks[verseKey(v.verse)]);
              const isMatch = searchNorm && normalize(v.text).includes(searchNorm);
              return (
                <button
                  key={v.verse}
                  type="button"
                  className={`verse${selected === v.verse ? ' selected' : ''}${isMatch ? ' match' : ''}`}
                  style={mark ? { background: mark.bg } : undefined}
                  onClick={() => setSelected(selected === v.verse ? null : v.verse)}
                >
                  <sup>{v.verse}</sup> {v.text}
                  {favs[verseKey(v.verse)] ? ' ⭐' : ''}
                </button>
              );
            })}
          </div>
        )}

        {selectedVerse && (
          <div className="verse-actions">
            <p><strong>{reference}:{selectedVerse.verse}</strong> — marcar com cor:</p>
            <div className="row">
              {MARK_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="mark-dot"
                  style={{ background: c.bg }}
                  title={c.label}
                  aria-label={`Marcar de ${c.label}`}
                  onClick={() => setMarks((prev) => ({ ...prev, [verseKey(selectedVerse.verse)]: c.id }))}
                />
              ))}
              <button
                type="button"
                className="btn ghost"
                onClick={() => setMarks((prev) => {
                  const next = { ...prev };
                  delete next[verseKey(selectedVerse.verse)];
                  return next;
                })}
              >
                Limpar cor
              </button>
              <button type="button" className="btn" onClick={() => toggleFav(selectedVerse)}>
                {favs[verseKey(selectedVerse.verse)] ? '⭐ Desfavoritar' : '⭐ Favoritar'}
              </button>
            </div>
          </div>
        )}

        <div className="row bible-nav">
          <button type="button" className="btn" onClick={() => goChapter(-1)}>← Anterior</button>
          <button type="button" className="btn" onClick={() => goChapter(1)}>Próximo →</button>
        </div>
        <div className="row">
          <button
            type="button"
            className="btn primary"
            onClick={() => onStudy(reference, verses.map((v) => `${v.verse} ${v.text}`).join('\n'))}
          >
            <Icon name="search" size={16} /> Estudar este capítulo
          </button>
          <button type="button" className="btn" onClick={() => onSermon(reference)}>
            <Icon name="sparkles" size={16} /> Gerar esboço deste texto
          </button>
        </div>
        <p className="note">
          Textos bíblicos fornecidos pela API pública Bolls (bolls.life). Para uso comercial,
          verifique as licenças das traduções com os respectivos detentores de direitos.
        </p>
      </section>
    </>
  );
}

/* ---------- Pergunte à IA (voz ou texto, resposta falada) ---------- */

export function AskAI({ aiSettings }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [speaking, setSpeaking] = useState(false);

  const ask = async (event) => {
    event.preventDefault();
    if (!question.trim()) return;
    setBusy(true);
    setError('');
    setAnswer('');
    stopSpeaking();
    setSpeaking(false);
    try {
      const raw = await generateWithAI(
        aiSettings,
        [
          'Responda à pergunta de estudo bíblico abaixo de forma pastoral, clara e fiel às Escrituras.',
          'Cite referências bíblicas reais de apoio (só a referência, sem transcrever versículos de memória).',
          'Se a pergunta fugir do tema bíblico/ministerial, responda brevemente e reconduza ao estudo da Bíblia.',
          `Pergunta: ${question.trim()}`,
          'Responda somente com JSON válido neste formato: {"resposta": "sua resposta em parágrafos curtos"}',
        ].join('\n'),
      );
      const data = parseLooseJSON(raw);
      setAnswer((data?.resposta || String(raw)).trim());
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const listen = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    if (speakText(answer)) {
      setSpeaking(true);
      const check = setInterval(() => {
        if (!window.speechSynthesis.speaking) {
          setSpeaking(false);
          clearInterval(check);
        }
      }, 500);
    }
  };

  return (
    <form className="card form" onSubmit={ask}>
      <h2 className="with-icon"><Icon name="mic" size={19} /> Pergunte à IA</h2>
      <p className="hint">
        Tire dúvidas de estudo bíblico por voz ou texto e ouça a resposta.
        {!voiceInputSupported() && ' (Neste navegador, o ditado por voz não está disponível — digite a pergunta.)'}
      </p>
      <label>
        Sua pergunta
        <textarea
          rows={2}
          value={question}
          placeholder="Ex.: O que significa a palavra graça na Bíblia?"
          onChange={(e) => setQuestion(e.target.value)}
        />
      </label>
      <div className="row">
        <MicButton onText={(text) => setQuestion((q) => (q ? `${q} ${text}` : text))} />
        <button type="submit" className="btn primary" disabled={busy || !question.trim()}>
          {busy ? 'Pensando…' : 'Perguntar'}
        </button>
      </div>
      {error && <p className="ai-error" role="alert">{error}</p>}
      {answer && (
        <div className="ai-box">
          <p className="prewrap">{answer}</p>
          {'speechSynthesis' in window && (
            <button type="button" className="btn" onClick={listen}>
              {speaking ? <><Icon name="stop" size={15} /> Parar de ouvir</> : <><Icon name="volume" size={16} /> Ouvir resposta</>}
            </button>
          )}
          <p className="note">A IA pode errar: confira as referências na sua Bíblia.</p>
        </div>
      )}
    </form>
  );
}

/* ---------- Dicionário bíblico com IA ---------- */

const DICTIONARY_TERMS = [
  'Graça', 'Aliança', 'Tabernáculo', 'Fariseus', 'Saduceus', 'Sheol', 'Ágape', 'Koinonia',
  'Parábola', 'Profeta', 'Sacerdote', 'Levita', 'Sinédrio', 'Sinagoga', 'Holocausto',
  'Expiação', 'Redenção', 'Santificação', 'Justificação', 'Arrependimento', 'Batismo',
  'Ceia do Senhor', 'Pentecostes', 'Apóstolo', 'Evangelho', 'Reino de Deus', 'Messias',
  'Emanuel', 'Hosana', 'Amém', 'Aleluia', 'Jerusalém', 'Belém', 'Galileia', 'Jordão',
  'Deserto', 'Maná', 'Arca da Aliança', 'Templo', 'Dízimo', 'Primícias',
];

export function Dictionary({ aiSettings }) {
  const [cache, setCache] = useLocalStorage('bep:dictCache', {});
  const [term, setTerm] = useState('');
  const [entry, setEntry] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const lookup = async (rawTerm) => {
    const clean = (rawTerm || '').trim();
    if (!clean) return;
    const key = normalize(clean);
    if (cache[key]) {
      setEntry(cache[key]);
      setError('');
      return;
    }
    setBusy(true);
    setError('');
    setEntry(null);
    try {
      const raw = await generateWithAI(
        aiSettings,
        [
          `Monte um verbete de dicionário bíblico sobre: "${clean}".`,
          'Seja preciso: use somente informações bem estabelecidas e referências bíblicas reais.',
          'Se o termo tiver palavra correspondente em hebraico ou grego, informe a transliteração e o sentido original.',
          'Responda somente com JSON válido neste formato exato:',
          '{',
          '  "termo": "nome do verbete",',
          '  "significado": "significado resumido em 1 ou 2 frases",',
          '  "origem": "origem da palavra (hebraico/grego) e nuances, se houver",',
          '  "referencias": ["referências bíblicas reais onde aparece ou é tratado"],',
          '  "contexto": "contexto histórico/teológico desenvolvido em 1 parágrafo",',
          '  "aplicacao": "aplicação prática para a vida cristã hoje"',
          '}',
        ].join('\n'),
      );
      const data = parseLooseJSON(raw);
      if (!data) throw new Error('A IA respondeu num formato inesperado. Tente de novo.');
      const verbete = {
        termo: data.termo || clean,
        significado: data.significado || '',
        origem: data.origem || '',
        referencias: Array.isArray(data.referencias) ? data.referencias : [],
        contexto: data.contexto || '',
        aplicacao: data.aplicacao || '',
      };
      setEntry(verbete);
      setCache((prev) => ({ ...prev, [key]: verbete }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const saved = Object.entries(cache);

  return (
    <>
      <div className="page-head">
        <h1 className="page-title with-icon"><span className="title-icon"><Icon name="dictionary" size={22} /></span> Dicionário bíblico</h1>
        <span className="badge">{saved.length} salvos</span>
      </div>

      <form
        className="card form"
        onSubmit={(e) => { e.preventDefault(); lookup(term); }}
      >
        <label>
          Buscar termo, pessoa, lugar ou palavra no original
          <input
            value={term}
            placeholder="Ex.: graça, tabernáculo, fariseus, ágape…"
            onChange={(e) => setTerm(e.target.value)}
          />
        </label>
        <div className="row">
          <MicButton onText={(text) => setTerm(text)} />
          <button type="submit" className="btn primary" disabled={busy || !term.trim()}>
            {busy ? 'Consultando…' : <><Icon name="search" size={16} /> Consultar</>}
          </button>
        </div>
        {error && <p className="ai-error" role="alert">{error}</p>}
        <p className="hint">Termos frequentes:</p>
        <div className="chips">
          {DICTIONARY_TERMS.map((t) => (
            <button
              key={t}
              type="button"
              className="chip"
              onClick={() => { setTerm(t); lookup(t); }}
            >
              {t}
            </button>
          ))}
        </div>
      </form>

      {entry && (
        <article className="card detail">
          <h1>{entry.termo}</h1>
          {entry.significado && <p><strong>Significado:</strong> {entry.significado}</p>}
          {entry.origem && (
            <section><h2>Origem da palavra</h2><p className="prewrap">{entry.origem}</p></section>
          )}
          {entry.referencias?.length > 0 && (
            <section>
              <h2>Onde aparece na Bíblia</h2>
              <p>{entry.referencias.join(' · ')}</p>
            </section>
          )}
          {entry.contexto && (
            <section><h2>Contexto</h2><p className="prewrap">{entry.contexto}</p></section>
          )}
          {entry.aplicacao && (
            <section><h2>Aplicação</h2><p className="prewrap">{entry.aplicacao}</p></section>
          )}
          <p className="note">Verbete gerado com IA e salvo neste dispositivo. Confira as referências.</p>
        </article>
      )}

      {saved.length > 0 && (
        <section className="card">
          <h2>Verbetes salvos</h2>
          <div className="chips">
            {saved.map(([key, verbete]) => (
              <button key={key} type="button" className="chip" onClick={() => setEntry(verbete)}>
                {verbete.termo}
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

/* ---------- Planner ministerial ---------- */

const PLANNER_SECTIONS = [
  { id: 'events', label: 'Agenda' },
  { id: 'prayers', label: 'Orações' },
  { id: 'visits', label: 'Visitas' },
];

export function Planner({ go }) {
  const [data, setData] = useLocalStorage('bep:planner', { events: [], prayers: [], visits: [] });
  const [section, setSection] = useState('events');
  const [form, setForm] = useState({});
  const [editingId, setEditingId] = useState(null);

  const items = useMemo(() => {
    const list = [...(data[section] || [])];
    if (section === 'events') list.sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
    if (section === 'visits') list.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    if (section === 'prayers') list.sort((a, b) => Number(a.answered) - Number(b.answered));
    return list;
  }, [data, section]);

  const save = (event) => {
    event.preventDefault();
    const item = { ...form, id: editingId || newId() };
    setData((prev) => ({
      ...prev,
      [section]: editingId
        ? prev[section].map((i) => (i.id === editingId ? item : i))
        : [item, ...prev[section]],
    }));
    setForm({});
    setEditingId(null);
  };

  const remove = (id) => {
    if (!window.confirm('Excluir este item?')) return;
    setData((prev) => ({ ...prev, [section]: prev[section].filter((i) => i.id !== id) }));
  };

  const edit = (item) => {
    setForm(item);
    setEditingId(item.id);
    window.scrollTo({ top: 0 });
  };

  const set = (key, value) => setForm({ ...form, [key]: value });
  const fmtDate = (iso) =>
    iso ? new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' }) : '';

  return (
    <>
      <div className="page-head">
        <h1 className="page-title with-icon"><span className="title-icon"><Icon name="calendar" size={22} /></span> Planner ministerial</h1>
      </div>

      <div className="chips" role="tablist" aria-label="Seções do planner">
        {PLANNER_SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={section === s.id}
            className={section === s.id ? 'chip active' : 'chip'}
            onClick={() => { setSection(s.id); setForm({}); setEditingId(null); }}
          >
            {s.label} ({data[s.id]?.length || 0})
          </button>
        ))}
        <button type="button" className="chip" onClick={() => go('esbocos')}>
          <Icon name="scroll" size={16} /> Arquivo de mensagens
        </button>
      </div>

      <form className="card form" onSubmit={save}>
        <h2>{editingId ? 'Editar' : 'Adicionar'} — {PLANNER_SECTIONS.find((s) => s.id === section).label}</h2>
        {section === 'events' && (
          <>
            <label>Título<input required value={form.title || ''} placeholder="Ex.: Culto de domingo, reunião de obreiros…" onChange={(e) => set('title', e.target.value)} /></label>
            <div className="form-grid">
              <label>Data<input type="date" required value={form.date || ''} onChange={(e) => set('date', e.target.value)} /></label>
              <label>Hora<input type="time" value={form.time || ''} onChange={(e) => set('time', e.target.value)} /></label>
            </div>
            <label>Local<input value={form.place || ''} placeholder="Ex.: Igreja sede, casa da irmã Maria…" onChange={(e) => set('place', e.target.value)} /></label>
          </>
        )}
        {section === 'prayers' && (
          <>
            <label>Nome<input required value={form.name || ''} placeholder="Por quem vamos orar?" onChange={(e) => set('name', e.target.value)} /></label>
            <label>Pedido<textarea rows={2} value={form.request || ''} placeholder="Qual é o pedido de oração?" onChange={(e) => set('request', e.target.value)} /></label>
          </>
        )}
        {section === 'visits' && (
          <>
            <label>Pessoa / família<input required value={form.person || ''} placeholder="Quem foi visitado?" onChange={(e) => set('person', e.target.value)} /></label>
            <label>Data<input type="date" value={form.date || ''} onChange={(e) => set('date', e.target.value)} /></label>
            <label>Observações<textarea rows={2} value={form.notes || ''} placeholder="Como foi a visita? Próximos passos…" onChange={(e) => set('notes', e.target.value)} /></label>
          </>
        )}
        <div className="row">
          <button type="submit" className="btn primary">{editingId ? 'Salvar alterações' : 'Adicionar'}</button>
          {editingId && (
            <button type="button" className="btn" onClick={() => { setForm({}); setEditingId(null); }}>Cancelar</button>
          )}
        </div>
      </form>

      <section className="card">
        {items.length === 0 ? (
          <p className="hint">Nada por aqui ainda. Adicione o primeiro item acima.</p>
        ) : (
          <ul className="recent">
            {items.map((item) => (
              <li key={item.id} className="planner-item">
                <span>
                  {section === 'events' && (
                    <><strong>{item.title}</strong><br /><small>{fmtDate(item.date)}{item.time ? ` · ${item.time}` : ''}{item.place ? ` · ${item.place}` : ''}</small></>
                  )}
                  {section === 'prayers' && (
                    <><strong>{item.name}</strong><br /><small>{item.request}</small></>
                  )}
                  {section === 'visits' && (
                    <><strong>{item.person}</strong><br /><small>{fmtDate(item.date)}{item.notes ? ` · ${item.notes}` : ''}</small></>
                  )}
                </span>
                <span className="row planner-actions">
                  {section === 'prayers' && (
                    <button
                      type="button"
                      className="btn ghost"
                      onClick={() => setData((prev) => ({
                        ...prev,
                        prayers: prev.prayers.map((p) => (p.id === item.id ? { ...p, answered: !p.answered } : p)),
                      }))}
                    >
                      {item.answered ? 'Reabrir' : 'Respondido'}
                    </button>
                  )}
                  <button type="button" className="btn ghost" onClick={() => edit(item)}>Editar</button>
                  <button type="button" className="btn ghost" onClick={() => remove(item.id)}>Excluir</button>
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="note">Tudo fica salvo só neste dispositivo.</p>
      </section>
    </>
  );
}
