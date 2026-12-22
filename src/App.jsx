import { useEffect, useMemo, useRef, useState } from 'react';
import { BOOKS, buildReadingPlan, verseOfDay } from './data.js';

/* ---------- persistência local (tudo fica no dispositivo) ---------- */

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
      /* armazenamento cheio/indisponível: o app segue em memória */
    }
  }, [key, value]);
  return [value, setValue];
}

const newId = () =>
  window.crypto?.randomUUID ? window.crypto.randomUUID() : `id-${Date.now()}-${Math.random()}`;

const normalize = (s) =>
  (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });

/* ---------- app ---------- */

const TABS = [
  { id: 'inicio', label: 'Início', icon: '🏠' },
  { id: 'livros', label: 'Livros', icon: '📖' },
  { id: 'exegese', label: 'Exegese', icon: '🔍' },
  { id: 'esbocos', label: 'Esboços', icon: '🎙️' },
  { id: 'plano', label: 'Plano', icon: '🗓️' },
];

export default function App() {
  const [tab, setTab] = useState('inicio');
  const [theme, setTheme] = useLocalStorage('bep:theme', 'dark');
  const [readChapters, setReadChapters] = useLocalStorage('bep:readChapters', {});
  const [studies, setStudies] = useLocalStorage('bep:studies', []);
  const [sermons, setSermons] = useLocalStorage('bep:sermons', []);
  const [planDone, setPlanDone] = useLocalStorage('bep:planDone', []);
  const [focusStudyId, setFocusStudyId] = useState(null);
  const [focusSermonId, setFocusSermonId] = useState(null);

  const plan = useMemo(buildReadingPlan, []);
  const totalRead = Object.values(readChapters).reduce((sum, arr) => sum + arr.length, 0);

  const go = (next) => {
    setTab(next);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="app" data-theme={theme}>
      <header className="topbar">
        <div className="brand">
          <img src="./icons/icon.svg" alt="" width="38" height="38" />
          <div>
            <strong>Bíblia Exegese Pro</strong>
            <small>Assistente ministerial</small>
          </div>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
          title={theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>

      <main className="content">
        {tab === 'inicio' && (
          <Dashboard
            studies={studies}
            sermons={sermons}
            plan={plan}
            planDone={planDone}
            totalRead={totalRead}
            go={go}
            openStudy={(id) => { setFocusStudyId(id); go('exegese'); }}
            openSermon={(id) => { setFocusSermonId(id); go('esbocos'); }}
          />
        )}
        {tab === 'livros' && (
          <Books readChapters={readChapters} setReadChapters={setReadChapters} />
        )}
        {tab === 'exegese' && (
          <Studies studies={studies} setStudies={setStudies} focusId={focusStudyId} />
        )}
        {tab === 'esbocos' && (
          <Sermons sermons={sermons} setSermons={setSermons} focusId={focusSermonId} />
        )}
        {tab === 'plano' && (
          <ReadingPlan plan={plan} planDone={planDone} setPlanDone={setPlanDone} />
        )}
      </main>

      <nav className="tabbar" aria-label="Navegação principal">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={tab === t.id ? 'tab active' : 'tab'}
            onClick={() => go(t.id)}
            aria-current={tab === t.id ? 'page' : undefined}
          >
            <span aria-hidden="true">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

/* ---------- início / dashboard ---------- */

function Dashboard({ studies, sermons, plan, planDone, totalRead, go, openStudy, openSermon }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  const verse = verseOfDay();
  const planPct = plan.length ? Math.round((planDone.length / plan.length) * 100) : 0;
  const nextDay = plan.find((d) => !planDone.includes(d.day));

  return (
    <>
      <section className="hero card">
        <p className="eyebrow">{greeting} 🙏</p>
        <h1>Versículo do dia</h1>
        <blockquote>“{verse.text}”</blockquote>
        <cite>{verse.ref}</cite>
      </section>

      <section className="stats" aria-label="Resumo">
        <button type="button" className="stat card" onClick={() => go('exegese')}>
          <strong>{studies.length}</strong>
          <span>{studies.length === 1 ? 'estudo de exegese' : 'estudos de exegese'}</span>
        </button>
        <button type="button" className="stat card" onClick={() => go('esbocos')}>
          <strong>{sermons.length}</strong>
          <span>{sermons.length === 1 ? 'esboço de sermão' : 'esboços de sermão'}</span>
        </button>
        <button type="button" className="stat card" onClick={() => go('livros')}>
          <strong>{totalRead}</strong>
          <span>{totalRead === 1 ? 'capítulo lido' : 'capítulos lidos'}</span>
        </button>
        <button type="button" className="stat card" onClick={() => go('plano')}>
          <strong>{planPct}%</strong>
          <span>do plano de leitura</span>
        </button>
      </section>

      <section className="card">
        <h2>Leitura de hoje</h2>
        {nextDay ? (
          <>
            <p>
              <strong>Dia {nextDay.day}</strong> do plano Novo Testamento em 90 dias:{' '}
              {nextDay.label}
            </p>
            <div className="progress" aria-hidden="true">
              <div style={{ width: `${planPct}%` }} />
            </div>
            <button type="button" className="btn primary" onClick={() => go('plano')}>
              Abrir plano de leitura
            </button>
          </>
        ) : (
          <p>🎉 Plano concluído! Você leu o Novo Testamento inteiro. Que tal recomeçar?</p>
        )}
      </section>

      <section className="card">
        <h2>Atalhos</h2>
        <div className="shortcuts">
          <button type="button" className="btn" onClick={() => go('exegese')}>🔍 Novo estudo de exegese</button>
          <button type="button" className="btn" onClick={() => go('esbocos')}>🎙️ Novo esboço de sermão</button>
          <button type="button" className="btn" onClick={() => go('livros')}>📖 Marcar capítulos lidos</button>
        </div>
      </section>

      {(studies.length > 0 || sermons.length > 0) && (
        <section className="card">
          <h2>Recentes</h2>
          <ul className="recent">
            {studies.slice(0, 3).map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => openStudy(s.id)}>
                  🔍 {s.reference} <small>· {formatDate(s.updatedAt)}</small>
                </button>
              </li>
            ))}
            {sermons.slice(0, 3).map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => openSermon(s.id)}>
                  🎙️ {s.title} <small>· {formatDate(s.updatedAt)}</small>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="note">
        Tudo o que você cria aqui fica salvo apenas neste dispositivo. O texto bíblico não vem
        embutido no app: nos estudos, cole o texto da sua Bíblia ou do seu aplicativo preferido.
      </p>
    </>
  );
}

/* ---------- livros da Bíblia ---------- */

function Books({ readChapters, setReadChapters }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('todos');
  const [selected, setSelected] = useState(null);

  const visible = BOOKS.filter(
    (b) =>
      (filter === 'todos' || b.testament === filter) &&
      normalize(b.name).includes(normalize(query)),
  );

  const toggleChapter = (book, chapter) => {
    setReadChapters((prev) => {
      const current = prev[book.name] || [];
      const next = current.includes(chapter)
        ? current.filter((c) => c !== chapter)
        : [...current, chapter].sort((a, b) => a - b);
      return { ...prev, [book.name]: next };
    });
  };

  if (selected) {
    const read = readChapters[selected.name] || [];
    const pct = Math.round((read.length / selected.chapters) * 100);
    return (
      <>
        <button type="button" className="btn ghost" onClick={() => setSelected(null)}>
          ← Voltar aos livros
        </button>
        <section className="card">
          <p className="eyebrow">{selected.testament === 'AT' ? 'Antigo Testamento' : 'Novo Testamento'}</p>
          <h1>{selected.name}</h1>
          <p>
            {read.length} de {selected.chapters}{' '}
            {selected.chapters === 1 ? 'capítulo lido' : 'capítulos lidos'} ({pct}%)
          </p>
          <div className="progress" aria-hidden="true"><div style={{ width: `${pct}%` }} /></div>
          <p className="hint">Toque em um capítulo para marcar ou desmarcar como lido.</p>
          <div className="chapters">
            {Array.from({ length: selected.chapters }, (_, i) => i + 1).map((chapter) => (
              <button
                key={chapter}
                type="button"
                className={read.includes(chapter) ? 'chapter read' : 'chapter'}
                onClick={() => toggleChapter(selected, chapter)}
                aria-pressed={read.includes(chapter)}
              >
                {chapter}
              </button>
            ))}
          </div>
          <div className="row">
            <button
              type="button"
              className="btn"
              onClick={() =>
                setReadChapters((prev) => ({
                  ...prev,
                  [selected.name]: Array.from({ length: selected.chapters }, (_, i) => i + 1),
                }))
              }
            >
              Marcar todos
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => setReadChapters((prev) => ({ ...prev, [selected.name]: [] }))}
            >
              Limpar marcações
            </button>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <h1 className="page-title">Livros da Bíblia</h1>
      <input
        className="search"
        type="search"
        placeholder="Buscar livro… (ex.: Salmos, João)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Buscar livro"
      />
      <div className="chips" role="group" aria-label="Filtrar por testamento">
        {[
          ['todos', 'Todos (66)'],
          ['AT', 'Antigo Testamento'],
          ['NT', 'Novo Testamento'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            className={filter === value ? 'chip active' : 'chip'}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="empty">Nenhum livro encontrado para “{query}”.</p>
      ) : (
        <ul className="book-list">
          {visible.map((book) => {
            const readCount = (readChapters[book.name] || []).length;
            const pct = Math.round((readCount / book.chapters) * 100);
            return (
              <li key={book.id}>
                <button type="button" className="book card" onClick={() => setSelected(book)}>
                  <span className="book-main">
                    <strong>{book.name}</strong>
                    <small>
                      {book.testament === 'AT' ? 'Antigo Testamento' : 'Novo Testamento'} ·{' '}
                      {book.chapters} {book.chapters === 1 ? 'capítulo' : 'capítulos'}
                      {readCount > 0 && ` · ${readCount} lido${readCount > 1 ? 's' : ''}`}
                    </small>
                  </span>
                  <span className={pct === 100 ? 'badge done' : 'badge'}>
                    {pct === 100 ? '✓ Lido' : `${pct}%`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

/* ---------- exegese guiada ---------- */

const STUDY_FIELDS = [
  ['reference', 'Referência bíblica *', 'Ex.: Romanos 8:28-30', 'input'],
  ['text', 'Texto bíblico (cole aqui)', 'Cole o texto da sua Bíblia ou aplicativo…', 'textarea'],
  ['context', 'Contexto histórico e literário', 'Quem escreveu, para quem, em que situação? O que vem antes e depois?', 'textarea'],
  ['keywords', 'Palavras-chave no original', 'Termos em hebraico/grego, significados e nuances…', 'textarea'],
  ['structure', 'Estrutura do texto', 'Como o trecho se divide? Ideia central de cada parte…', 'textarea'],
  ['application', 'Aplicação prática', 'O que este texto pede de mim / da igreja hoje?', 'textarea'],
  ['prayer', 'Oração', 'Transforme o estudo em oração…', 'textarea'],
];

const emptyStudy = () =>
  Object.fromEntries(STUDY_FIELDS.map(([key]) => [key, '']));

function Studies({ studies, setStudies, focusId }) {
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null); // null | {id?, ...campos}
  const [viewing, setViewing] = useState(() => studies.find((s) => s.id === focusId) || null);

  const visible = studies.filter((s) =>
    normalize(Object.values(s).join(' ')).includes(normalize(query)),
  );

  const save = (event) => {
    event.preventDefault();
    const now = new Date().toISOString();
    if (editing.id) {
      setStudies((prev) =>
        prev.map((s) => (s.id === editing.id ? { ...editing, updatedAt: now } : s)),
      );
      setViewing({ ...editing, updatedAt: now });
    } else {
      const created = { ...editing, id: newId(), createdAt: now, updatedAt: now };
      setStudies((prev) => [created, ...prev]);
      setViewing(created);
    }
    setEditing(null);
  };

  const remove = (study) => {
    if (!window.confirm(`Excluir o estudo de ${study.reference}?`)) return;
    setStudies((prev) => prev.filter((s) => s.id !== study.id));
    setViewing(null);
  };

  if (editing) {
    return (
      <form className="card form" onSubmit={save}>
        <h1>{editing.id ? 'Editar estudo' : 'Novo estudo de exegese'}</h1>
        {STUDY_FIELDS.map(([key, label, placeholder, kind]) => (
          <label key={key}>
            {label}
            {kind === 'input' ? (
              <input
                required={key === 'reference'}
                value={editing[key]}
                placeholder={placeholder}
                onChange={(e) => setEditing({ ...editing, [key]: e.target.value })}
              />
            ) : (
              <textarea
                rows={key === 'text' ? 5 : 3}
                value={editing[key]}
                placeholder={placeholder}
                onChange={(e) => setEditing({ ...editing, [key]: e.target.value })}
              />
            )}
          </label>
        ))}
        <div className="row">
          <button type="submit" className="btn primary">Salvar estudo</button>
          <button type="button" className="btn" onClick={() => setEditing(null)}>Cancelar</button>
        </div>
      </form>
    );
  }

  if (viewing) {
    return (
      <>
        <button type="button" className="btn ghost" onClick={() => setViewing(null)}>
          ← Voltar aos estudos
        </button>
        <article className="card detail">
          <p className="eyebrow">Estudo de exegese · {formatDate(viewing.updatedAt)}</p>
          <h1>{viewing.reference}</h1>
          {STUDY_FIELDS.slice(1).map(([key, label]) =>
            viewing[key]?.trim() ? (
              <section key={key}>
                <h2>{label.replace(' (cole aqui)', '')}</h2>
                <p className="prewrap">{viewing[key]}</p>
              </section>
            ) : null,
          )}
          <div className="row">
            <button type="button" className="btn primary" onClick={() => setEditing(viewing)}>
              Editar
            </button>
            <button type="button" className="btn danger" onClick={() => remove(viewing)}>
              Excluir
            </button>
          </div>
        </article>
      </>
    );
  }

  return (
    <>
      <div className="page-head">
        <h1 className="page-title">Exegese guiada</h1>
        <button type="button" className="btn primary" onClick={() => setEditing(emptyStudy())}>
          + Novo estudo
        </button>
      </div>
      <input
        className="search"
        type="search"
        placeholder="Buscar nos estudos…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Buscar nos estudos"
      />
      {visible.length === 0 ? (
        <div className="empty card">
          <p>{studies.length === 0
            ? 'Você ainda não tem estudos. Comece pelo texto que vai pregar ou estudar nesta semana.'
            : `Nenhum estudo encontrado para “${query}”.`}</p>
          {studies.length === 0 && (
            <button type="button" className="btn primary" onClick={() => setEditing(emptyStudy())}>
              Criar meu primeiro estudo
            </button>
          )}
        </div>
      ) : (
        <ul className="item-list">
          {visible.map((study) => (
            <li key={study.id}>
              <button type="button" className="item card" onClick={() => setViewing(study)}>
                <strong>{study.reference}</strong>
                <small>
                  Atualizado em {formatDate(study.updatedAt)}
                  {study.application?.trim() &&
                    ` · ${study.application.trim().slice(0, 80)}${study.application.length > 80 ? '…' : ''}`}
                </small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/* ---------- esboços de sermão ---------- */

const emptySermon = () => ({
  title: '', theme: '', baseText: '', intro: '', points: [''], conclusion: '',
});

function Sermons({ sermons, setSermons, focusId }) {
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(() => sermons.find((s) => s.id === focusId) || null);

  const visible = sermons.filter((s) =>
    normalize([s.title, s.theme, s.baseText, s.intro, ...(s.points || []), s.conclusion].join(' '))
      .includes(normalize(query)),
  );

  const save = (event) => {
    event.preventDefault();
    const cleaned = { ...editing, points: editing.points.filter((p) => p.trim()) };
    const now = new Date().toISOString();
    if (cleaned.id) {
      const updated = { ...cleaned, updatedAt: now };
      setSermons((prev) => prev.map((s) => (s.id === cleaned.id ? updated : s)));
      setViewing(updated);
    } else {
      const created = { ...cleaned, id: newId(), createdAt: now, updatedAt: now };
      setSermons((prev) => [created, ...prev]);
      setViewing(created);
    }
    setEditing(null);
  };

  const remove = (sermon) => {
    if (!window.confirm(`Excluir o esboço “${sermon.title}”?`)) return;
    setSermons((prev) => prev.filter((s) => s.id !== sermon.id));
    setViewing(null);
  };

  if (editing) {
    const set = (key, value) => setEditing({ ...editing, [key]: value });
    return (
      <form className="card form" onSubmit={save}>
        <h1>{editing.id ? 'Editar esboço' : 'Novo esboço de sermão'}</h1>
        <label>
          Título *
          <input required value={editing.title} placeholder="Ex.: Deus no controle da história"
            onChange={(e) => set('title', e.target.value)} />
        </label>
        <label>
          Tema
          <input value={editing.theme} placeholder="Ex.: Soberania de Deus"
            onChange={(e) => set('theme', e.target.value)} />
        </label>
        <label>
          Texto base
          <input value={editing.baseText} placeholder="Ex.: Romanos 8:28"
            onChange={(e) => set('baseText', e.target.value)} />
        </label>
        <label>
          Introdução
          <textarea rows={3} value={editing.intro} placeholder="Como você vai abrir a mensagem?"
            onChange={(e) => set('intro', e.target.value)} />
        </label>
        <fieldset>
          <legend>Pontos da mensagem</legend>
          {editing.points.map((point, i) => (
            <div className="point-row" key={i}>
              <span>{i + 1}.</span>
              <textarea
                rows={2}
                value={point}
                placeholder={`Ponto ${i + 1} (com ilustrações e referências)`}
                onChange={(e) => {
                  const points = [...editing.points];
                  points[i] = e.target.value;
                  set('points', points);
                }}
              />
              {editing.points.length > 1 && (
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Remover ponto ${i + 1}`}
                  onClick={() => set('points', editing.points.filter((_, j) => j !== i))}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            className="btn"
            onClick={() => set('points', [...editing.points, ''])}
          >
            + Adicionar ponto
          </button>
        </fieldset>
        <label>
          Conclusão / apelo
          <textarea rows={3} value={editing.conclusion}
            placeholder="Como você vai encerrar e chamar à resposta?"
            onChange={(e) => set('conclusion', e.target.value)} />
        </label>
        <div className="row">
          <button type="submit" className="btn primary">Salvar esboço</button>
          <button type="button" className="btn" onClick={() => setEditing(null)}>Cancelar</button>
        </div>
      </form>
    );
  }

  if (viewing) {
    return (
      <>
        <button type="button" className="btn ghost" onClick={() => setViewing(null)}>
          ← Voltar aos esboços
        </button>
        <article className="card detail">
          <p className="eyebrow">
            Esboço de sermão · {formatDate(viewing.updatedAt)}
            {viewing.theme && ` · Tema: ${viewing.theme}`}
          </p>
          <h1>{viewing.title}</h1>
          {viewing.baseText && <p><strong>Texto base:</strong> {viewing.baseText}</p>}
          {viewing.intro?.trim() && (
            <section><h2>Introdução</h2><p className="prewrap">{viewing.intro}</p></section>
          )}
          {viewing.points?.length > 0 && (
            <section>
              <h2>Pontos da mensagem</h2>
              <ol className="points">
                {viewing.points.map((point, i) => (
                  <li key={i} className="prewrap">{point}</li>
                ))}
              </ol>
            </section>
          )}
          {viewing.conclusion?.trim() && (
            <section><h2>Conclusão / apelo</h2><p className="prewrap">{viewing.conclusion}</p></section>
          )}
          <div className="row">
            <button
              type="button"
              className="btn primary"
              onClick={() => setEditing({ ...viewing, points: viewing.points?.length ? viewing.points : [''] })}
            >
              Editar
            </button>
            <button type="button" className="btn danger" onClick={() => remove(viewing)}>
              Excluir
            </button>
          </div>
        </article>
      </>
    );
  }

  return (
    <>
      <div className="page-head">
        <h1 className="page-title">Esboços de sermão</h1>
        <button type="button" className="btn primary" onClick={() => setEditing(emptySermon())}>
          + Novo esboço
        </button>
      </div>
      <input
        className="search"
        type="search"
        placeholder="Buscar nos esboços…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Buscar nos esboços"
      />
      {visible.length === 0 ? (
        <div className="empty card">
          <p>{sermons.length === 0
            ? 'Você ainda não tem esboços. Monte a estrutura da sua próxima mensagem aqui.'
            : `Nenhum esboço encontrado para “${query}”.`}</p>
          {sermons.length === 0 && (
            <button type="button" className="btn primary" onClick={() => setEditing(emptySermon())}>
              Criar meu primeiro esboço
            </button>
          )}
        </div>
      ) : (
        <ul className="item-list">
          {visible.map((sermon) => (
            <li key={sermon.id}>
              <button type="button" className="item card" onClick={() => setViewing(sermon)}>
                <strong>{sermon.title}</strong>
                <small>
                  {[sermon.baseText, sermon.theme].filter(Boolean).join(' · ')}
                  {(sermon.baseText || sermon.theme) && ' · '}
                  Atualizado em {formatDate(sermon.updatedAt)}
                </small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/* ---------- plano de leitura ---------- */

function ReadingPlan({ plan, planDone, setPlanDone }) {
  const nextRef = useRef(null);
  const pct = plan.length ? Math.round((planDone.length / plan.length) * 100) : 0;
  const nextDay = plan.find((d) => !planDone.includes(d.day));

  const toggle = (day) =>
    setPlanDone((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );

  return (
    <>
      <h1 className="page-title">Plano de leitura</h1>
      <section className="card">
        <h2>Novo Testamento em 90 dias</h2>
        <p>
          {planDone.length} de {plan.length} dias concluídos ({pct}%).
          {nextDay
            ? <> Próxima leitura: <strong>Dia {nextDay.day} — {nextDay.label}</strong>.</>
            : ' 🎉 Plano concluído, parabéns!'}
        </p>
        <div className="progress" aria-hidden="true"><div style={{ width: `${pct}%` }} /></div>
        <div className="row">
          {nextDay && (
            <button
              type="button"
              className="btn primary"
              onClick={() => nextRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            >
              Ir para o dia {nextDay.day}
            </button>
          )}
          {planDone.length > 0 && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (window.confirm('Reiniciar o plano? Todas as marcações serão apagadas.')) {
                  setPlanDone([]);
                }
              }}
            >
              Reiniciar plano
            </button>
          )}
        </div>
      </section>

      <ul className="plan-list">
        {plan.map((item) => {
          const done = planDone.includes(item.day);
          const isNext = nextDay?.day === item.day;
          return (
            <li key={item.day} ref={isNext ? nextRef : null}>
              <label className={`plan-day card${done ? ' done' : ''}${isNext ? ' next' : ''}`}>
                <input type="checkbox" checked={done} onChange={() => toggle(item.day)} />
                <span>
                  <strong>Dia {item.day}</strong>
                  {isNext && <em className="badge">próximo</em>}
                  <small>{item.label}</small>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </>
  );
}
