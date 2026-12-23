/* Manual de Cerimônia: como conduzir as cerimônias da Assembleia de Deus.
 * Conteúdo próprio, salvo no app (funciona offline). Favoritos no localStorage. */
import { useEffect, useMemo, useState } from 'react';
import { CEREMONIES } from './ceremonies-data.js';
import { generateCeremonyPDF } from './pdf.js';
import { Icon } from './icons.jsx';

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

const normalize = (s) =>
  (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const NOTE =
  'Cada igreja e cada campo têm seus usos e costumes. Este manual é um guia prático: a orientação do seu pastor local prevalece sempre.';

function ceremonyToText(c) {
  const lines = [
    `${c.icon} ${c.title}`,
    c.summary,
    '',
    'OBJETIVO',
    c.objective,
    '',
    'BASE BÍBLICA',
    ...c.base.map((b) => `• ${b}`),
    '',
    'PREPARAÇÃO',
    ...c.preparation.map((p) => `• ${p}`),
    '',
    'ROTEIRO PASSO A PASSO',
    ...c.script.flatMap((s, i) => [`${i + 1}. ${s.title}`, s.text, '']),
    'MODELOS DE FALA DO DIRIGENTE',
    ...c.speeches.flatMap((s) => [s.title, `“${s.text}”`, '']),
    'HINOS SUGERIDOS (Harpa Cristã)',
    ...c.hymns.map((h) => `• ${h}`),
    '',
    'CUIDADOS PASTORAIS',
    ...c.care.map((p) => `• ${p}`),
    '',
    NOTE,
    '— Assistente Ministerial, Manual de Cerimônia',
  ];
  return lines.join('\n');
}

export function Ceremonies() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('todas');
  const [favorites, setFavorites] = useLocalStorage('bep:ceremonyFavorites', []);
  const [selectedId, setSelectedId] = useState(null);
  const [feedback, setFeedback] = useState('');

  const toggleFavorite = (id) =>
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return CEREMONIES.filter((c) => {
      if (filter === 'favoritas' && !favorites.includes(c.id)) return false;
      if (filter === 'destaques' && !c.featured) return false;
      if (!q) return true;
      const haystack = normalize(
        [c.title, c.summary, c.objective, ...c.base].join(' '),
      );
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [query, filter, favorites]);

  const selected = CEREMONIES.find((c) => c.id === selectedId) || null;

  const share = async (c) => {
    const text = ceremonyToText(c);
    try {
      if (navigator.share) {
        await navigator.share({ title: `Manual de Cerimônia — ${c.title}`, text });
        return;
      }
      throw new Error('sem compartilhamento');
    } catch (err) {
      if (err?.name === 'AbortError') return;
      try {
        await navigator.clipboard.writeText(text);
        setFeedback('Texto copiado! É só colar onde quiser compartilhar.');
      } catch {
        setFeedback('Não foi possível compartilhar neste aparelho. Use o botão Gerar PDF.');
      }
      window.setTimeout(() => setFeedback(''), 4000);
    }
  };

  if (selected) {
    const c = selected;
    const isFav = favorites.includes(c.id);
    return (
      <article className="detail card ceremony-detail">
        <button type="button" className="btn ghost" onClick={() => { setSelectedId(null); window.scrollTo({ top: 0 }); }}>
          ← Voltar às cerimônias
        </button>
        <p className="eyebrow">Manual de Cerimônia{c.featured ? ' · Destaque' : ''}</p>
        <h1>{c.icon} {c.title}</h1>
        <p className="hint">{c.summary}</p>

        <div className="row ceremony-actions">
          <button type="button" className="btn primary" onClick={() => generateCeremonyPDF(c)}>
            <Icon name="file" size={16} /> Gerar PDF
          </button>
          <button type="button" className="btn" onClick={() => share(c)}>
            <Icon name="share" size={16} /> Compartilhar
          </button>
          <button
            type="button"
            className="btn"
            aria-pressed={isFav}
            onClick={() => toggleFavorite(c.id)}
          >
            {isFav ? <><Icon name="star" size={16} /> Favoritada</> : <><Icon name="star" size={16} /> Favoritar</>}
          </button>
        </div>
        {feedback && <p className="note" role="status">{feedback}</p>}

        <section>
          <h2>Objetivo</h2>
          <p className="prewrap">{c.objective}</p>
        </section>

        <section>
          <h2>Base bíblica</h2>
          <ul className="ceremony-list">
            {c.base.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </section>

        <section>
          <h2>Preparação</h2>
          <ul className="ceremony-list">
            {c.preparation.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>

        <section>
          <h2>Roteiro passo a passo</h2>
          <ol className="ceremony-steps">
            {c.script.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <p className="prewrap">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>Modelos de fala do dirigente</h2>
          {c.speeches.map((s) => (
            <div key={s.title} className="ceremony-speech">
              <strong>{s.title}</strong>
              <blockquote>“{s.text}”</blockquote>
            </div>
          ))}
        </section>

        <section>
          <h2>Hinos sugeridos (Harpa Cristã)</h2>
          <ul className="ceremony-list">
            {c.hymns.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </section>

        <section>
          <h2>Cuidados pastorais</h2>
          <ul className="ceremony-list">
            {c.care.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>

        <p className="note ceremony-note">{NOTE}</p>
      </article>
    );
  }

  return (
    <>
      <section className="card">
        <p className="eyebrow">Manual de Cerimônia</p>
        <h1 className="page-title">Cerimônias da Assembleia de Deus</h1>
        <p className="hint">
          Como conduzir cada cerimônia: objetivo, base bíblica, preparação, roteiro
          passo a passo, modelos de fala, hinos da Harpa Cristã e cuidados pastorais.
          Funciona offline e dá para gerar PDF de cada cerimônia.
        </p>
        <input
          className="search"
          type="search"
          placeholder="Buscar cerimônia (ex.: batismo, ceia, velório)…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar cerimônia"
        />
        <div className="chips ceremony-chips" role="group" aria-label="Filtrar cerimônias">
          {[
            ['todas', 'Todas'],
            ['destaques', '⭐ Destaques'],
            ['favoritas', 'Minhas favoritas'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={filter === id ? 'chip active' : 'chip'}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <section className="card empty">
          <p>
            {filter === 'favoritas'
              ? 'Você ainda não favoritou nenhuma cerimônia. Abra uma cerimônia e toque em “Favoritar”.'
              : 'Nenhuma cerimônia encontrada para essa busca.'}
          </p>
        </section>
      ) : (
        <ul className="item-list">
          {filtered.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                className="item card ceremony-item"
                onClick={() => { setSelectedId(c.id); window.scrollTo({ top: 0 }); }}
              >
                <span className="ceremony-item-head">
                  <strong>{c.icon} {c.title}</strong>
                  {favorites.includes(c.id) && <span aria-label="Favoritada">⭐</span>}
                </span>
                <small>{c.summary}</small>
                {c.featured && <em className="badge">Destaque</em>}
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="note ceremony-note">{NOTE}</p>
    </>
  );
}
