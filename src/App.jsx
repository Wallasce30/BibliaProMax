import {
useEffect, useMemo, useRef, useState } from 'react';
import { BOOKS, DEVOTIONALS, buildReadingPlan, verseOfDay } from './data.js';
import {
  DEFAULT_AI_SETTINGS,
  devotionalPrompt,
  exegesisPrompt,
  generateWithAI,
  normalizeAIExegesis,
  normalizeAISermon,
  normalizeDevotional,
  sermonPrompt,
} from './ai.js';
import { generateDevotionalPDF, generateSermonPDF } from './pdf.js';
import {
  LOGO_MODES, LOGO_POSITIONS, POSTER_FORMATS, POSTER_STYLES, drawPoster, prepareLogo,
} from './poster.js';
import { AskAI, BibleReader, Dictionary, MicButton, Planner } from './features.jsx';
import { Ceremonies } from './ceremonies.jsx';
import { Icon } from './icons.jsx';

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
  { id: 'inicio', label: 'Início', icon: 'home' },
  { id: 'biblia', label: 'Bíblia', icon: 'book' },
  { id: 'ia', label: 'IA', icon: 'sparkles' },
  { id: 'esbocos', label: 'Esboços', icon: 'scroll' },
  { id: 'cartaz', label: 'Cartaz', icon: 'image' },
  { id: 'mais', label: 'Mais', icon: 'grid' },
];

const MORE_TABS = [
  { id: 'livros', label: 'Livros da Bíblia', icon: 'books', hint: '66 livros e capítulos lidos' },
  { id: 'exegese', label: 'Exegese guiada', icon: 'search', hint: 'Estudos com ajuda da IA' },
  { id: 'cerimonias', label: 'Manual de Cerimônia', icon: 'dove', hint: 'Batismo, Santa Ceia, velório e mais' },
  { id: 'dicionario', label: 'Dicionário bíblico', icon: 'dictionary', hint: 'Termos, pessoas e lugares' },
  { id: 'agenda', label: 'Planner ministerial', icon: 'calendar', hint: 'Agenda, orações e visitas' },
  { id: 'plano', label: 'Plano de leitura', icon: 'target', hint: 'Novo Testamento em 90 dias' },
];

export default function App() {
  const [tab, setTab] = useState('inicio');
  const [theme, setTheme] = useLocalStorage('bep:theme', 'dark');
  const [readChapters, setReadChapters] = useLocalStorage('bep:readChapters', {});
  const [studies, setStudies] = useLocalStorage('bep:studies', []);
  const [sermons, setSermons] = useLocalStorage('bep:sermons', []);
  const [planDone, setPlanDone] = useLocalStorage('bep:planDone', []);
  const [aiSettings, setAiSettings] = useLocalStorage('bep:aiSettings', DEFAULT_AI_SETTINGS);
  const [focusStudyId, setFocusStudyId] = useState(null);
  const [focusSermonId, setFocusSermonId] = useState(null);
  const [showMore, setShowMore] = useState(false);
  const [studyPrefill, setStudyPrefill] = useState(null);
  const [aiPrefill, setAiPrefill] = useState(null);

  const plan = useMemo(buildReadingPlan, []);
  const totalRead = Object.values(readChapters).reduce((sum, arr) => sum + arr.length, 0);

  const go = (next) => {
    setShowMore(false);
    setTab(next);
    window.scrollTo({ top: 0 });
  };

  const saveAISermon = (draft) => {
    const now = new Date().toISOString();
    const created = { ...draft, id: newId(), createdAt: now, updatedAt: now };
    setSermons((prev) => [created, ...prev]);
    setFocusSermonId(created.id);
    go('esbocos');
  };

  return (
    <div className="app" data-theme={theme}>
      <header className="topbar">
        <div className="brand">
          <img src="./icons/icon.svg" alt="" width="38" height="38" />
          <div>
            <strong>Assistente Ministerial</strong>
            <small>Estudo bíblico e pregação</small>
          </div>
        </div>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
          title={theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} /> {theme === 'dark' ? 'Claro' : 'Escuro'}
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
            aiSettings={aiSettings}
          />
        )}
        {tab === 'biblia' && (
          <BibleReader
            onStudy={(reference, text) => { setStudyPrefill({ reference, text, nonce: Date.now() }); go('exegese'); }}
            onSermon={(reference) => { setAiPrefill({ baseText: reference, nonce: Date.now() }); go('ia'); }}
          />
        )}
        {tab === 'cerimonias' && <Ceremonies />}
        {tab === 'dicionario' && <Dictionary aiSettings={aiSettings} />}
        {tab === 'agenda' && <Planner go={go} />}
        {tab === 'livros' && (
          <Books readChapters={readChapters} setReadChapters={setReadChapters} />
        )}
        {tab === 'exegese' && (
          <Studies studies={studies} setStudies={setStudies} focusId={focusStudyId} aiSettings={aiSettings} prefill={studyPrefill} />
        )}
        {tab === 'esbocos' && (
          <Sermons sermons={sermons} setSermons={setSermons} focusId={focusSermonId} go={go} />
        )}
        {tab === 'ia' && (
          <AIStudio
            aiSettings={aiSettings}
            setAiSettings={setAiSettings}
            onSaveSermon={saveAISermon}
            prefill={aiPrefill}
          />
        )}
        {tab === 'cartaz' && <PosterStudio />}
        {tab === 'plano' && (
          <ReadingPlan plan={plan} planDone={planDone} setPlanDone={setPlanDone} />
        )}
      </main>

      {showMore && (
        <div className="more-sheet" role="menu" aria-label="Mais opções">
          {MORE_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="menuitem"
              className={tab === t.id ? 'more-item active' : 'more-item'}
              onClick={() => go(t.id)}
            >
              <span className="more-icon"><Icon name={t.icon} size={21} /></span>
              <span>
                <strong>{t.label}</strong>
                <small>{t.hint}</small>
              </span>
            </button>
          ))}
        </div>
      )}

      <nav className="tabbar" aria-label="Navegação principal">
        {TABS.map((t) => {
          const isMore = t.id === 'mais';
          const active = isMore
            ? showMore || MORE_TABS.some((m) => m.id === tab)
            : tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              className={active ? 'tab active' : 'tab'}
              onClick={() => (isMore ? setShowMore(!showMore) : go(t.id))}
              aria-current={active ? 'page' : undefined}
              aria-expanded={isMore ? showMore : undefined}
            >
              <span className="tab-icon"><Icon name={t.icon} size={23} /></span>
              {t.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

/* ---------- início / dashboard ---------- */

function Dashboard({ studies, sermons, plan, planDone, totalRead, go, openStudy, openSermon, aiSettings }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  const verse = verseOfDay();
  const planPct = plan.length ? Math.round((planDone.length / plan.length) * 100) : 0;
  const nextDay = plan.find((d) => !planDone.includes(d.day));
  const [showDevotional, setShowDevotional] = useState(false);

  return (
    <>
      <section
        className="hero card hero-click"
        role="button"
        tabIndex={0}
        aria-label="Abrir devocional do versículo do dia"
        onClick={() => setShowDevotional(true)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setShowDevotional(true); } }}
      >
        <div className="hero-top">
          <p className="eyebrow">{greeting}</p>
          <span className="hero-mark" aria-hidden="true"><Icon name="cross" size={18} /></span>
        </div>
        <h1>Versículo do dia</h1>
        <blockquote>“{verse.text}”</blockquote>
        <div className="hero-ref"><span className="hero-line" aria-hidden="true" /><cite>{verse.ref}</cite></div>
        <p className="hero-hint"><Icon name="sparkles" size={14} /> Toque para abrir o devocional e compartilhar</p>
      </section>

      {showDevotional && (
        <Devotional verse={verse} aiSettings={aiSettings} onClose={() => setShowDevotional(false)} />
      )}

      <section className="stats" aria-label="Resumo">
        <button type="button" className="stat card" onClick={() => go('exegese')}>
          <span className="stat-icon"><Icon name="search" size={19} /></span>
          <strong>{studies.length}</strong>
          <span>{studies.length === 1 ? 'estudo de exegese' : 'estudos de exegese'}</span>
        </button>
        <button type="button" className="stat card" onClick={() => go('esbocos')}>
          <span className="stat-icon"><Icon name="scroll" size={19} /></span>
          <strong>{sermons.length}</strong>
          <span>{sermons.length === 1 ? 'esboço de sermão' : 'esboços de sermão'}</span>
        </button>
        <button type="button" className="stat card" onClick={() => go('livros')}>
          <span className="stat-icon"><Icon name="book" size={19} /></span>
          <strong>{totalRead}</strong>
          <span>{totalRead === 1 ? 'capítulo lido' : 'capítulos lidos'}</span>
        </button>
        <button type="button" className="stat card" onClick={() => go('plano')}>
          <span className="stat-icon"><Icon name="target" size={19} /></span>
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
          <p>Plano concluído! Você leu o Novo Testamento inteiro. Que tal recomeçar?</p>
        )}
      </section>

      <section className="card">
        <h2>Atalhos</h2>
        <div className="shortcuts">
          <button type="button" className="shortcut" onClick={() => go('exegese')}>
            <span className="shortcut-icon"><Icon name="search" size={21} /></span>
            <span className="shortcut-text"><strong>Novo estudo</strong><small>Exegese guiada com IA</small></span>
            <Icon name="chevron" size={16} className="shortcut-chevron" />
          </button>
          <button type="button" className="shortcut" onClick={() => go('ia')}>
            <span className="shortcut-icon"><Icon name="sparkles" size={21} /></span>
            <span className="shortcut-text"><strong>Esboço com IA</strong><small>Gerar pregação completa</small></span>
            <Icon name="chevron" size={16} className="shortcut-chevron" />
          </button>
          <button type="button" className="shortcut" onClick={() => go('esbocos')}>
            <span className="shortcut-icon"><Icon name="feather" size={21} /></span>
            <span className="shortcut-text"><strong>Novo esboço</strong><small>Escrever um sermão</small></span>
            <Icon name="chevron" size={16} className="shortcut-chevron" />
          </button>
          <button type="button" className="shortcut" onClick={() => go('biblia')}>
            <span className="shortcut-icon"><Icon name="book" size={21} /></span>
            <span className="shortcut-text"><strong>Ler a Bíblia</strong><small>ARC e ARA</small></span>
            <Icon name="chevron" size={16} className="shortcut-chevron" />
          </button>
          <button type="button" className="shortcut" onClick={() => go('dicionario')}>
            <span className="shortcut-icon"><Icon name="dictionary" size={21} /></span>
            <span className="shortcut-text"><strong>Dicionário</strong><small>Termos, pessoas e lugares</small></span>
            <Icon name="chevron" size={16} className="shortcut-chevron" />
          </button>
          <button type="button" className="shortcut" onClick={() => go('agenda')}>
            <span className="shortcut-icon"><Icon name="calendar" size={21} /></span>
            <span className="shortcut-text"><strong>Planner</strong><small>Agenda, orações e visitas</small></span>
            <Icon name="chevron" size={16} className="shortcut-chevron" />
          </button>
          <button type="button" className="shortcut" onClick={() => go('cerimonias')}>
            <span className="shortcut-icon"><Icon name="dove" size={21} /></span>
            <span className="shortcut-text"><strong>Cerimônias</strong><small>Manual da Assembleia de Deus</small></span>
            <Icon name="chevron" size={16} className="shortcut-chevron" />
          </button>
          <button type="button" className="shortcut" onClick={() => go('livros')}>
            <span className="shortcut-icon"><Icon name="books" size={21} /></span>
            <span className="shortcut-text"><strong>Capítulos lidos</strong><small>Marcar sua leitura</small></span>
            <Icon name="chevron" size={16} className="shortcut-chevron" />
          </button>
        </div>
      </section>

      {(studies.length > 0 || sermons.length > 0) && (
        <section className="card">
          <h2>Recentes</h2>
          <ul className="recent">
            {studies.slice(0, 3).map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => openStudy(s.id)}>
                  <Icon name="search" size={16} className="recent-icon" /> {s.reference} <small>· {formatDate(s.updatedAt)}</small>
                </button>
              </li>
            ))}
            {sermons.slice(0, 3).map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => openSermon(s.id)}>
                  <Icon name="scroll" size={16} className="recent-icon" /> {s.title} <small>· {formatDate(s.updatedAt)}</small>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="note">
        Tudo o que você cria aqui fica salvo apenas neste dispositivo. Só sai daqui o texto que
        você enviar para a IA ao gerar um esboço ou análise. Na aba Bíblia, os textos (ARC, ARA
        e ARA) são carregados pela internet e os capítulos lidos ficam salvos para reler offline.
      </p>
    </>
  );
}


/* ---------- devocional do versículo do dia ---------- */

function Devotional({ verse, aiSettings, onClose }) {
  const todayKey = new Date().toISOString().slice(0, 10);
  const cacheKey = `bep:devotional:${todayKey}:${verse.ref}`;
  const [dev, setDev] = useState(() => {
    try {
      const raw = window.localStorage.getItem(cacheKey);
      if (raw) return JSON.parse(raw);
    } catch {
      /* segue para o devocional embutido */
    }
    return DEVOTIONALS[verse.ref] || null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);

  async function generate() {
    setLoading(true);
    setError('');
    try {
      const raw = await generateWithAI(aiSettings, devotionalPrompt(verse));
      const parsed = normalizeDevotional(raw);
      if (!parsed) throw new Error('A IA respondeu num formato inesperado. Tente de novo.');
      setDev(parsed);
      try { window.localStorage.setItem(cacheKey, JSON.stringify(parsed)); } catch { /* sem espaço: segue sem salvar */ }
    } catch (err) {
      setError(err?.message || 'Não foi possível gerar o devocional agora. Verifique a internet e tente de novo.');
    } finally {
      setLoading(false);
    }
  }

  const shareText = [
    `*Devocional do dia*${dev?.titulo ? ` — ${dev.titulo}` : ''}`,
    '',
    `“${verse.text}”`,
    `— ${verse.ref}`,
    ...(dev?.reflexao ? ['', dev.reflexao] : []),
    ...(dev?.aplicacao ? ['', `*Para hoje:* ${dev.aplicacao}`] : []),
    ...(dev?.oracao ? ['', `*Oração:* ${dev.oracao}`] : []),
    '',
    '— Assistente Ministerial',
  ].join('\n');

  async function makePdfFile() {
    const dateLabel = new Date().toLocaleDateString('pt-BR', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    });
    const { blob, filename } = await generateDevotionalPDF({ verse, dev, dateLabel });
    return new File([blob], filename, { type: 'application/pdf' });
  }

  async function sharePdf() {
    setPdfBusy(true);
    setError('');
    try {
      const file = await makePdfFile();
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: 'Devocional do dia',
          text: `Devocional do dia — ${verse.ref}`,
          files: [file],
        });
      } else {
        downloadFile(file);
      }
    } catch (err) {
      if (err?.name !== 'AbortError') {
        setError('Não consegui gerar o PDF agora. Tente de novo em instantes.');
      }
    } finally {
      setPdfBusy(false);
    }
  }

  function downloadFile(file) {
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function downloadPdf() {
    setPdfBusy(true);
    setError('');
    try {
      downloadFile(await makePdfFile());
    } catch {
      setError('Não consegui gerar o PDF agora. Tente de novo em instantes.');
    } finally {
      setPdfBusy(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError('Não consegui copiar automaticamente neste aparelho.');
    }
  }

  return (
    <div className="devotional-overlay" role="dialog" aria-modal="true" aria-label="Devocional do dia" onClick={onClose}>
      <div className="devotional-sheet card" onClick={(e) => e.stopPropagation()}>
        <div className="devotional-head">
          <p className="eyebrow">Devocional do dia</p>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar devocional">
            <Icon name="x" size={18} />
          </button>
        </div>

        {dev?.titulo && <h2 className="devotional-title">{dev.titulo}</h2>}
        <blockquote className="devotional-verse">“{verse.text}”</blockquote>
        <div className="hero-ref"><span className="hero-line" aria-hidden="true" /><cite>{verse.ref}</cite></div>

        {error && !loading && (
          <p className="error devotional-status">{error}</p>
        )}
        {dev && (
          <>
            <section className="devotional-card">
              <span className="devotional-num">01.</span>
              <div>
                <h3>Reflexão <em>Meditação</em></h3>
                {dev.reflexao.split(/\n+/).filter(Boolean).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>
            {dev.aplicacao && (
              <section className="devotional-card">
                <span className="devotional-num">02.</span>
                <div>
                  <h3>Para hoje <em>Aplicação</em></h3>
                  <p>{dev.aplicacao}</p>
                </div>
              </section>
            )}
            {dev.oracao && (
              <section className="devotional-card">
                <span className="devotional-num">03.</span>
                <div>
                  <h3>Oração <em>Comunhão</em></h3>
                  <p>{dev.oracao}</p>
                </div>
              </section>
            )}
          </>
        )}

        <div className="devotional-actions">
          <button type="button" className="btn primary" onClick={sharePdf} disabled={pdfBusy}>
            <Icon name="share" size={16} /> {pdfBusy ? 'Gerando PDF…' : 'Compartilhar PDF'}
          </button>
          <button type="button" className="btn" onClick={downloadPdf} disabled={pdfBusy}>
            <Icon name="download" size={16} /> Baixar PDF
          </button>
          <button type="button" className="btn" onClick={copy}>
            <Icon name={copied ? 'check' : 'copy'} size={16} /> {copied ? 'Copiado!' : 'Copiar texto'}
          </button>
        </div>
        <button type="button" className="btn devotional-regen" onClick={generate} disabled={loading}>
          <Icon name="sparkles" size={16} /> {loading ? 'Gerando nova reflexão…' : 'Gerar outra reflexão com IA'}
        </button>
        <p className="muted small">O devocional vai em PDF, com fundo neutro e detalhes dourados. Em Compartilhar PDF você escolhe o aplicativo — WhatsApp, Instagram, Facebook e outros.</p>
      </div>
    </div>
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

function Studies({ studies, setStudies, focusId, aiSettings, prefill }) {
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null); // null | {id?, ...campos}
  const [viewing, setViewing] = useState(() => studies.find((s) => s.id === focusId) || null);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiError, setAiError] = useState('');

  useEffect(() => {
    if (prefill) {
      setViewing(null);
      setEditing({ ...emptyStudy(), reference: prefill.reference, text: prefill.text || '' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefill?.nonce]);

  const assistWithAI = async () => {
    if (!editing.reference.trim()) {
      setAiError('Informe primeiro a referência bíblica (ex.: Romanos 8:28-30) para a IA analisar.');
      return;
    }
    setAiBusy(true);
    setAiError('');
    try {
      const raw = await generateWithAI(
        aiSettings,
        exegesisPrompt({ reference: editing.reference, text: editing.text }),
      );
      const suggestion = normalizeAIExegesis(raw);
      const fields = ['context', 'keywords', 'structure', 'application', 'prayer'];
      const hasContent = fields.some((f) => editing[f]?.trim());
      const replace =
        !hasContent ||
        window.confirm(
          'A IA gerou uma análise. Toque em OK para substituir os campos já preenchidos, ' +
            'ou em Cancelar para acrescentar a sugestão abaixo do que você já escreveu (nada será apagado).',
        );
      setEditing((prev) => {
        const next = { ...prev };
        fields.forEach((f) => {
          if (!suggestion[f]) return;
          next[f] = replace || !prev[f]?.trim()
            ? suggestion[f]
            : `${prev[f].trim()}\n\n— Sugestão da IA —\n${suggestion[f]}`;
        });
        return next;
      });
    } catch (err) {
      setAiError(err.message);
    } finally {
      setAiBusy(false);
    }
  };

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
        <div className="ai-box">
          <p>
            <strong className="with-icon"><Icon name="sparkles" size={18} /> Assistente de exegese com IA</strong>
            <br />
            <small>
              Informe a referência (e cole o texto, se quiser) e a IA sugere contexto, palavras
              no original, estrutura, aplicação e oração. Confira sempre as informações geradas.
            </small>
          </p>
          <button type="button" className="btn primary" onClick={assistWithAI} disabled={aiBusy}>
            {aiBusy ? 'Analisando com IA… pode levar até um minuto' : <><Icon name="sparkles" size={17} /> Analisar com IA</>}
          </button>
          {aiError && <p className="ai-error" role="alert">{aiError}</p>}
        </div>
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
            <button type="button" className="btn" onClick={() => generateSermonPDF(viewing)}>
              <Icon name="file" size={17} /> Gerar PDF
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
  title: '', theme: '', baseText: '', intro: '', points: [''],
  historicalContext: '', geographicalContext: '', theologicalContext: '',
  illustration: '', application: '', conclusion: '', prayer: '',
});

function Sermons({ sermons, setSermons, focusId, go }) {
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(() => sermons.find((s) => s.id === focusId) || null);

  const visible = sermons.filter((s) =>
    normalize([s.title, s.theme, s.baseText, s.intro, ...(s.points || []), s.historicalContext, s.geographicalContext, s.theologicalContext, s.illustration, s.application, s.conclusion, s.prayer].join(' '))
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
          Contexto histórico
          <textarea rows={4} value={editing.historicalContext || ''}
            placeholder="Autor, destinatários, época e situação ao redor do texto…"
            onChange={(e) => set('historicalContext', e.target.value)} />
        </label>
        <label>
          Contexto geográfico
          <textarea rows={4} value={editing.geographicalContext || ''}
            placeholder="Lugares, região, distâncias e como a geografia ilumina o texto…"
            onChange={(e) => set('geographicalContext', e.target.value)} />
        </label>
        <label>
          Contexto teológico
          <textarea rows={4} value={editing.theologicalContext || ''}
            placeholder="Temas doutrinários, relação com o restante da Bíblia e com Cristo…"
            onChange={(e) => set('theologicalContext', e.target.value)} />
        </label>
        <label>
          Ilustração sugerida
          <textarea rows={2} value={editing.illustration || ''}
            placeholder="História, analogia ou exemplo do dia a dia…"
            onChange={(e) => set('illustration', e.target.value)} />
        </label>
        <label>
          Aplicação prática
          <textarea rows={2} value={editing.application || ''}
            placeholder="O que os ouvintes devem fazer com esta mensagem?"
            onChange={(e) => set('application', e.target.value)} />
        </label>
        <label>
          Conclusão / apelo
          <textarea rows={3} value={editing.conclusion}
            placeholder="Como você vai encerrar e chamar à resposta?"
            onChange={(e) => set('conclusion', e.target.value)} />
        </label>
        <label>
          Oração final
          <textarea rows={2} value={editing.prayer || ''}
            placeholder="Oração para encerrar a mensagem…"
            onChange={(e) => set('prayer', e.target.value)} />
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
          {viewing.historicalContext?.trim() && (
            <section><h2>Contexto histórico</h2><p className="prewrap">{viewing.historicalContext}</p></section>
          )}
          {viewing.geographicalContext?.trim() && (
            <section><h2>Contexto geográfico</h2><p className="prewrap">{viewing.geographicalContext}</p></section>
          )}
          {viewing.theologicalContext?.trim() && (
            <section><h2>Contexto teológico</h2><p className="prewrap">{viewing.theologicalContext}</p></section>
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
          {viewing.illustration?.trim() && (
            <section><h2>Ilustração sugerida</h2><p className="prewrap">{viewing.illustration}</p></section>
          )}
          {viewing.application?.trim() && (
            <section><h2>Aplicação prática</h2><p className="prewrap">{viewing.application}</p></section>
          )}
          {viewing.conclusion?.trim() && (
            <section><h2>Conclusão / apelo</h2><p className="prewrap">{viewing.conclusion}</p></section>
          )}
          {viewing.prayer?.trim() && (
            <section><h2>Oração final</h2><p className="prewrap">{viewing.prayer}</p></section>
          )}
          {viewing.aiGenerated && (
            <p className="note">Esboço gerado com ajuda de IA. Confira as referências bíblicas antes de pregar.</p>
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
        <div className="row head-actions">
          <button type="button" className="btn" onClick={() => go('ia')}>
            <Icon name="sparkles" size={17} /> Gerar com IA
          </button>
          <button type="button" className="btn primary" onClick={() => setEditing(emptySermon())}>
            + Novo esboço
          </button>
        </div>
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
            <div className="row empty-actions">
              <button type="button" className="btn primary" onClick={() => go('ia')}>
                <Icon name="sparkles" size={17} /> Gerar meu primeiro esboço com IA
              </button>
              <button type="button" className="btn" onClick={() => setEditing(emptySermon())}>
                Criar manualmente
              </button>
            </div>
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

/* ---------- IA: gerador de esboço + configurações ---------- */

function AIStudio({ aiSettings, setAiSettings, onSaveSermon, prefill }) {
  const [form, setForm] = useState({
    theme: '', baseText: '', audience: 'Igreja (culto de domingo)',
    duration: '30 a 40 minutos', style: 'Expositivo', notes: '',
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [keyDraft, setKeyDraft] = useState('');
  const [keySavedMsg, setKeySavedMsg] = useState('');

  const set = (key, value) => setForm({ ...form, [key]: value });

  useEffect(() => {
    if (prefill?.baseText) setForm((prev) => ({ ...prev, baseText: prefill.baseText }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefill?.nonce]);

  const generate = async (event) => {
    event.preventDefault();
    if (!form.theme.trim() && !form.baseText.trim()) {
      setError('Informe pelo menos o tema ou o texto base da mensagem.');
      return;
    }
    setBusy(true);
    setError('');
    setResult(null);
    try {
      const raw = await generateWithAI(aiSettings, sermonPrompt(form));
      setResult(normalizeAISermon(raw, form));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const saveKey = () => {
    if (!keyDraft.trim()) return;
    setAiSettings({ provider: 'gemini', geminiKey: keyDraft.trim() });
    setKeyDraft('');
    setKeySavedMsg('Chave salva neste dispositivo. As próximas gerações usarão o Gemini.');
  };

  const removeKey = () => {
    setAiSettings({ provider: 'gratuito', geminiKey: '' });
    setKeySavedMsg('Chave apagada deste dispositivo. O app voltou ao modo gratuito.');
  };

  return (
    <>
      <div className="page-head">
        <h1 className="page-title with-icon"><span className="title-icon"><Icon name="sparkles" size={22} /></span> IA ministerial</h1>
        <span className="badge">
          {aiSettings.provider === 'gemini' ? 'Gemini (minha chave)' : 'Gratuito (sem chave)'}
        </span>
      </div>

      <form className="card form ai-hero" onSubmit={generate}>
        <h2>Gerar esboço de pregação</h2>
        <p className="hint">
          Descreva a mensagem e a IA monta um esboço completo: título, introdução, pontos com
          referências, ilustração, aplicação, conclusão e oração. Você revisa antes de salvar
          e pode editar tudo depois.
        </p>
        <label>
          Tema da mensagem
          <input value={form.theme} placeholder="Ex.: Deus transforma o mal em bem"
            onChange={(e) => set('theme', e.target.value)} />
        </label>
        <div className="row">
          <MicButton onText={(text) => set('theme', form.theme ? `${form.theme} ${text}` : text)} />
          <span className="hint">Dite o tema por voz, se quiser.</span>
        </div>
        <label>
          Texto base
          <input value={form.baseText} placeholder="Ex.: Gênesis 50:20"
            onChange={(e) => set('baseText', e.target.value)} />
        </label>
        <div className="row">
          <MicButton onText={(text) => set('baseText', text)} />
          <span className="hint">Ou dite a referência, ex.: “Lucas capítulo dez”.</span>
        </div>
        <div className="form-grid">
          <label>
            Público-alvo
            <select value={form.audience} onChange={(e) => set('audience', e.target.value)}>
              <option>Igreja (culto de domingo)</option>
              <option>Jovens</option>
              <option>Evangelístico (visitantes)</option>
              <option>Culto de oração / vigília</option>
              <option>Estudo bíblico / escola dominical</option>
              <option>Família / casais</option>
              <option>Crianças</option>
            </select>
          </label>
          <label>
            Duração estimada
            <select value={form.duration} onChange={(e) => set('duration', e.target.value)}>
              <option>15 a 20 minutos</option>
              <option>30 a 40 minutos</option>
              <option>45 a 60 minutos</option>
            </select>
          </label>
          <label>
            Estilo
            <select value={form.style} onChange={(e) => set('style', e.target.value)}>
              <option>Expositivo</option>
              <option>Textual</option>
              <option>Temático</option>
            </select>
          </label>
        </div>
        <label>
          Observações (opcional)
          <textarea rows={2} value={form.notes}
            placeholder="Ex.: é aniversário da igreja; quero enfatizar gratidão…"
            onChange={(e) => set('notes', e.target.value)} />
        </label>
        <button type="submit" className="btn primary big" disabled={busy}>
          {busy
            ? aiSettings.provider === 'gemini'
              ? 'Gerando esboço…'
              : 'Gerando esboço… pode levar até um minuto no modo gratuito'
            : <><Icon name="sparkles" size={18} /> Gerar esboço com IA</>}
        </button>
        {error && <p className="ai-error" role="alert">{error}</p>}
        <p className="note">
          A IA pode errar: confira as referências bíblicas e adapte o esboço à sua igreja antes
          de pregar. O texto que você digita aqui é enviado ao serviço de IA escolhido abaixo;
          seus esboços e estudos salvos continuam só neste dispositivo.
        </p>
      </form>

      {result && (
        <article className="card detail ai-result">
          <p className="eyebrow">Esboço gerado com IA — revise antes de salvar</p>
          <h1>{result.title}</h1>
          {result.baseText && <p><strong>Texto base:</strong> {result.baseText}</p>}
          {result.intro && (
            <section><h2>Introdução</h2><p className="prewrap">{result.intro}</p></section>
          )}
          {result.historicalContext && (
            <section><h2>Contexto histórico</h2><p className="prewrap">{result.historicalContext}</p></section>
          )}
          {result.geographicalContext && (
            <section><h2>Contexto geográfico</h2><p className="prewrap">{result.geographicalContext}</p></section>
          )}
          {result.theologicalContext && (
            <section><h2>Contexto teológico</h2><p className="prewrap">{result.theologicalContext}</p></section>
          )}
          {result.points.length > 0 && (
            <section>
              <h2>Pontos da mensagem</h2>
              <ol className="points">
                {result.points.map((point, i) => (
                  <li key={i} className="prewrap">{point}</li>
                ))}
              </ol>
            </section>
          )}
          {result.illustration && (
            <section><h2>Ilustração sugerida</h2><p className="prewrap">{result.illustration}</p></section>
          )}
          {result.application && (
            <section><h2>Aplicação prática</h2><p className="prewrap">{result.application}</p></section>
          )}
          {result.conclusion && (
            <section><h2>Conclusão / apelo</h2><p className="prewrap">{result.conclusion}</p></section>
          )}
          {result.prayer && (
            <section><h2>Oração final</h2><p className="prewrap">{result.prayer}</p></section>
          )}
          <div className="row">
            <button type="button" className="btn primary" onClick={() => onSaveSermon(result)}>
              <Icon name="save" size={17} /> Salvar nos meus esboços
            </button>
            <button type="button" className="btn" onClick={() => generateSermonPDF(result)}>
              <Icon name="file" size={17} /> Gerar PDF
            </button>
            <button type="button" className="btn" onClick={() => setResult(null)}>
              Descartar
            </button>
          </div>
          <p className="note">Depois de salvar, você pode editar qualquer parte do esboço.</p>
        </article>
      )}

      <AskAI aiSettings={aiSettings} />

      <section className="card form">
        <h2 className="with-icon"><Icon name="settings" size={19} /> Configuração da IA</h2>
        <div className="provider-options" role="radiogroup" aria-label="Provedor de IA">
          <label className={aiSettings.provider === 'gratuito' ? 'provider active' : 'provider'}>
            <input
              type="radio"
              name="ai-provider"
              checked={aiSettings.provider === 'gratuito'}
              onChange={() => setAiSettings({ ...aiSettings, provider: 'gratuito' })}
            />
            <span>
              <strong>Gratuito (sem chave)</strong>
              <small>
                Funciona na hora, sem cadastro, usando modelos gratuitos de terceiros.
                Pode ter limites de uso e instabilidade em horários de pico — bom para
                esboços e análises rápidas.
              </small>
            </span>
          </label>
          <label className={aiSettings.provider === 'gemini' ? 'provider active' : 'provider'}>
            <input
              type="radio"
              name="ai-provider"
              checked={aiSettings.provider === 'gemini'}
              onChange={() => setAiSettings({ ...aiSettings, provider: 'gemini' })}
            />
            <span>
              <strong>Gemini (minha chave gratuita)</strong>
              <small>
                Qualidade melhor e mais estável, usando sua própria chave gratuita
                do Google. A chave fica salva só neste dispositivo.
              </small>
            </span>
          </label>
        </div>

        <div className="ai-box">
          <p>
            <strong>Como criar sua chave gratuita do Gemini (2 minutos):</strong>
          </p>
          <ol className="steps">
            <li>
              Abra{' '}
              <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">
                aistudio.google.com/apikey
              </a>{' '}
              e entre com sua conta Google.
            </li>
            <li>Toque em <strong>“Create API key”</strong> (criar chave de API).</li>
            <li>Copie a chave gerada e cole no campo abaixo.</li>
          </ol>
          {aiSettings.geminiKey ? (
            <>
              <p className="hint">✓ Uma chave do Gemini já está salva neste dispositivo.</p>
              <button type="button" className="btn danger" onClick={removeKey}>
                Apagar chave deste dispositivo
              </button>
            </>
          ) : (
            <div className="key-row">
              <input
                type="password"
                value={keyDraft}
                placeholder="Cole sua chave do Gemini aqui"
                autoComplete="off"
                onChange={(e) => setKeyDraft(e.target.value)}
                aria-label="Chave do Gemini"
              />
              <button type="button" className="btn primary" onClick={saveKey} disabled={!keyDraft.trim()}>
                Salvar chave
              </button>
            </div>
          )}
          {keySavedMsg && <p className="hint" role="status">{keySavedMsg}</p>}
          <p className="note">
            Privacidade: sua chave nunca sai deste aparelho, exceto para se autenticar na API do
            Google quando você gera algo. Ao usar a IA, o tema/texto que você digita é enviado
            ao serviço escolhido (Kilo/Pollinations no modo gratuito, Google no modo Gemini).
            Estudos, esboços e marcações salvos continuam apenas neste dispositivo.
          </p>
        </div>
      </section>
    </>
  );
}

/* ---------- cartaz de divulgação ---------- */

const DEFAULT_POSTER = {
  chamada: 'Culto especial',
  tema: '',
  versiculo: '',
  nome: '',
  data: '',
  hora: '',
  local: '',
  estilo: 'preto-dourado',
  formato: 'quadrado',
  recortarFundo: true,
  logoPosicao: 'topo-centro',
  logoTamanho: 24,
  logoModo: 'circulo',
  // Enquadramento da foto guardado POR FORMATO (zoom/posX/posY),
  // para o ajuste do post quadrado não quebrar o A4 e vice-versa.
  ajustes: {
    quadrado: { zoom: 1, posX: 50, posY: 50 },
    story: { zoom: 1, posX: 50, posY: 50 },
    a4: { zoom: 1, posX: 50, posY: 50 },
  },
};

function PosterStudio() {
  // Textos/estilo ficam salvos para reaproveitar; a foto NÃO é salva.
  const [form, setForm] = useLocalStorage('bep:poster', DEFAULT_POSTER);
  const [photo, setPhoto] = useState(null); // foto original (HTMLImageElement)
  const [cutout, setCutout] = useState(null); // foto sem fundo (canvas) ou null
  const [useCutout, setUseCutout] = useState(true);
  const [cutting, setCutting] = useState(''); // mensagem de progresso do recorte
  const [photoName, setPhotoName] = useState('');
  // Logomarca da igreja: fica SALVA no aparelho (dataURL até ~512px)
  // para reaproveitar nos próximos cartazes. A foto do pregador não salva.
  const [logoData, setLogoData] = useLocalStorage('bep:posterLogo', '');
  const [logoImg, setLogoImg] = useState(null); // HTMLImageElement da logo salva
  const [logoPrepared, setLogoPrepared] = useState(null); // canvas tratado
  const [error, setError] = useState('');
  const canvasRef = useRef(null);
  const photoUrlRef = useRef(null);
  const dragRef = useRef(null);
  const pointersRef = useRef(new Map());
  const pinchRef = useRef(null);

  const style = POSTER_STYLES.find((st) => st.id === form.estilo) || POSTER_STYLES[0];
  const format = POSTER_FORMATS.find((f) => f.id === form.formato) || POSTER_FORMATS[0];
  const set = (key, value) => setForm({ ...form, [key]: value });

  // Ajuste do formato atual (com migração do zoom/posY antigos).
  const ajuste = {
    zoom: 1, posX: 50, posY: 50,
    ...(form.ajustes?.[form.formato] || {}),
  };
  if (!form.ajustes && (form.zoom || form.posY !== undefined)) {
    ajuste.zoom = form.zoom || 1;
    ajuste.posY = form.posY ?? 50;
  }
  const setAjuste = (key, value) => {
    setForm({
      ...form,
      ajustes: {
        ...(form.ajustes || DEFAULT_POSTER.ajustes),
        [form.formato]: { ...ajuste, [key]: value },
      },
    });
  };

  const activePhoto = useCutout && cutout ? cutout : photo;

  useEffect(() => {
    if (!logoData) { setLogoImg(null); return undefined; }
    const img = new Image();
    img.onload = () => setLogoImg(img);
    img.onerror = () => setLogoImg(null);
    img.src = logoData;
    return undefined;
  }, [logoData]);

  useEffect(() => {
    setLogoPrepared(logoImg ? prepareLogo(logoImg, form.logoModo || 'circulo') : null);
  }, [logoImg, form.logoModo]);
  const drawForm = { ...form, zoom: ajuste.zoom, posX: ajuste.posX, posY: ajuste.posY };

  useEffect(() => {
    if (canvasRef.current) {
      drawPoster(canvasRef.current, {
        form: drawForm, style, format,
        photo: activePhoto, photoCutout: Boolean(useCutout && cutout),
        logo: logoPrepared,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form, style, format, activePhoto, useCutout, cutout, logoPrepared]);

  useEffect(() => () => {
    if (photoUrlRef.current) URL.revokeObjectURL(photoUrlRef.current);
  }, []);

  const runCutout = async (img) => {
    setCutting('Preparando o recorte do fundo…');
    try {
      const { removePhotoBackground } = await import('./backgroundRemoval.js');
      const result = await removePhotoBackground(img, setCutting);
      setCutout(result);
      setUseCutout(true);
    } catch {
      setCutout(null);
      setUseCutout(false);
      setError('Não consegui recortar o fundo dessa foto — mantive a foto original. '
        + 'Você ainda pode ajustar zoom e posição abaixo.');
    } finally {
      setCutting('');
    }
  };

  const onPhoto = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Escolha um arquivo de imagem (JPG ou PNG).');
      return;
    }
    setError('');
    setCutout(null);
    if (photoUrlRef.current) URL.revokeObjectURL(photoUrlRef.current);
    const url = URL.createObjectURL(file);
    photoUrlRef.current = url;
    const img = new Image();
    img.onload = () => {
      setPhoto(img);
      setPhotoName(file.name);
      if (form.recortarFundo !== false) runCutout(img);
    };
    img.onerror = () => setError('Não consegui abrir essa imagem. Tente outra foto.');
    img.src = url;
  };

  const removePhoto = () => {
    if (photoUrlRef.current) URL.revokeObjectURL(photoUrlRef.current);
    photoUrlRef.current = null;
    setPhoto(null);
    setCutout(null);
    setPhotoName('');
    setCutting('');
  };

  const onLogo = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Escolha um arquivo de imagem (JPG ou PNG) para a logomarca.');
      return;
    }
    setError('');
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      // Reduz para no máximo 512px antes de salvar (não estoura o aparelho).
      const prepared = prepareLogo(img, 'original');
      if (prepared) setLogoData(prepared.toDataURL('image/png'));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError('Não consegui abrir essa imagem. Tente outra logomarca.');
    };
    img.src = url;
  };

  const removeLogo = () => { setLogoData(''); setLogoImg(null); setLogoPrepared(null); };

  const fileName = () => {
    const base = (form.tema || 'cartaz-culto')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
      .slice(0, 50) || 'cartaz-culto';
    return `${base}.png`;
  };

  const toBlob = () => new Promise((resolve) => {
    drawPoster(canvasRef.current, {
      form: drawForm, style, format,
      photo: activePhoto, photoCutout: Boolean(useCutout && cutout),
      logo: logoPrepared,
    });
    canvasRef.current.toBlob(resolve, 'image/png');
  });

  const download = async () => {
    const blob = await toBlob();
    if (!blob) { setError('Não consegui gerar a imagem. Tente de novo.'); return; }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName();
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const canShare = typeof navigator !== 'undefined' && !!navigator.share;
  const share = async () => {
    const blob = await toBlob();
    if (!blob) { setError('Não consegui gerar a imagem. Tente de novo.'); return; }
    const file = new File([blob], fileName(), { type: 'image/png' });
    if (navigator.canShare && !navigator.canShare({ files: [file] })) {
      await download();
      return;
    }
    try {
      await navigator.share({ files: [file], title: form.tema || 'Cartaz do culto' });
    } catch {
      /* usuário cancelou o compartilhamento */
    }
  };

  /* Enquadrar direto na prévia: arrastar com 1 dedo move a foto;
     pinçar com 2 dedos aumenta/diminui (zoom). */
  const applyAjuste = (patch) => {
    setForm((prev) => ({
      ...prev,
      ajustes: {
        ...(prev.ajustes || DEFAULT_POSTER.ajustes),
        [prev.formato]: { ...ajuste, ...(prev.ajustes?.[prev.formato] || {}), ...patch },
      },
    }));
  };
  const onPointerDown = (e) => {
    if (!activePhoto) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture?.(e.pointerId);
    if (pointersRef.current.size === 2) {
      const [a, b] = [...pointersRef.current.values()];
      pinchRef.current = {
        dist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        zoom: ajuste.zoom,
      };
      dragRef.current = null;
    } else if (pointersRef.current.size === 1) {
      dragRef.current = {
        id: e.pointerId, x: e.clientX, y: e.clientY,
        posX: ajuste.posX, posY: ajuste.posY,
        w: e.currentTarget.clientWidth, h: e.currentTarget.clientHeight,
      };
    }
  };
  const onPointerMove = (e) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointersRef.current.size === 2 && pinchRef.current) {
      const [a, b] = [...pointersRef.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const zoom = Math.min(3, Math.max(0.5, pinchRef.current.zoom * (dist / pinchRef.current.dist)));
      applyAjuste({ zoom: Math.round(zoom * 100) / 100 });
      return;
    }
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    const clamp = (v) => Math.min(100, Math.max(0, v));
    const sinal = (useCutout && cutout) || ajuste.zoom < 1 ? 1 : -1;
    applyAjuste({
      posX: clamp(drag.posX + sinal * ((e.clientX - drag.x) / drag.w) * 120),
      posY: clamp(drag.posY + sinal * ((e.clientY - drag.y) / drag.h) * 120),
    });
  };
  const onPointerUp = (e) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) pinchRef.current = null;
    if (pointersRef.current.size === 0) dragRef.current = null;
    else if (pointersRef.current.size === 1) {
      // Ao soltar um dedo da pinça, recomeça o arrastar do ponto atual.
      const [[id, pt]] = [...pointersRef.current.entries()];
      dragRef.current = {
        id, x: pt.x, y: pt.y, posX: ajuste.posX, posY: ajuste.posY,
        w: e.currentTarget.clientWidth, h: e.currentTarget.clientHeight,
      };
    }
  };

  return (
    <>
      <section className="card form">
        <h2 className="with-icon"><Icon name="image" size={20} /> Cartaz de divulgação</h2>
        <p className="note">
          Monte o cartaz do culto ou da pregação: anexe a foto de quem vai ministrar,
          preencha tema, dia, hora e local, escolha um fundo e baixe a imagem pronta
          para postar ou imprimir. A foto é usada só aqui no seu aparelho — ela não
          é enviada para nenhum servidor nem fica salva no app. O recorte do fundo
          também é feito no aparelho (na primeira vez, o app baixa só a ferramenta
          de recorte; a sua foto não sai daqui).
        </p>

        <label>
          Foto de quem vai ministrar
          <input type="file" accept="image/jpeg,image/png,image/*" onChange={onPhoto} />
        </label>
        <label className="check-row">
          <input
            type="checkbox"
            checked={form.recortarFundo !== false}
            onChange={(e) => {
              set('recortarFundo', e.target.checked);
              if (e.target.checked && photo && !cutout && !cutting) runCutout(photo);
              if (!e.target.checked) setUseCutout(false);
            }}
          />
          Recortar o fundo da foto automaticamente
        </label>
        {cutting && <p className="note" role="status">⏳ {cutting}</p>}
        {photo && (
          <>
            <p className="note">
              Foto anexada: {photoName}{' '}
              <button type="button" className="btn ghost" onClick={removePhoto}>Remover foto</button>
            </p>
            {cutout && (
              <div className="row">
                <button
                  type="button"
                  className={`btn${useCutout ? ' primary' : ''}`}
                  onClick={() => setUseCutout(true)}
                >
                  Fundo recortado
                </button>
                <button
                  type="button"
                  className={`btn${!useCutout ? ' primary' : ''}`}
                  onClick={() => setUseCutout(false)}
                >
                  Foto original
                </button>
              </div>
            )}
            <label>
              Zoom da foto ({ajuste.zoom.toFixed(2).replace('.', ',')}x) — menor que 1 mostra a foto inteira
              <input
                type="range" min="0.5" max="3" step="0.05" value={ajuste.zoom}
                onChange={(e) => setAjuste('zoom', Number(e.target.value))}
              />
            </label>
            <label>
              Posição horizontal da foto
              <input
                type="range" min="0" max="100" step="1" value={ajuste.posX}
                onChange={(e) => setAjuste('posX', Number(e.target.value))}
              />
            </label>
            <label>
              Posição vertical da foto (enquadrar o rosto)
              <input
                type="range" min="0" max="100" step="1" value={ajuste.posY}
                onChange={(e) => setAjuste('posY', Number(e.target.value))}
              />
            </label>
            <p className="note">
              Dica: na prévia, <strong>arraste a foto com um dedo</strong> para mover e
              <strong>pinçe com dois dedos</strong> para aumentar ou diminuir. O ajuste fica guardado para cada formato (quadrado, story e A4).
            </p>
          </>
        )}

        <label>
          Logomarca da igreja (opcional — fica salva no aparelho)
          <input type="file" accept="image/jpeg,image/png,image/*" onChange={onLogo} />
        </label>
        {logoData && (
          <>
            <p className="note">
              Logomarca salva neste aparelho e usada nos cartazes.{' '}
              <button type="button" className="btn ghost" onClick={removeLogo}>
                Apagar logomarca
              </button>
            </p>
            <div className="form-grid">
              <label>
                Posição da logomarca
                <select value={form.logoPosicao || 'topo-centro'}
                  onChange={(e) => set('logoPosicao', e.target.value)}>
                  {LOGO_POSITIONS.map((pos) => (
                    <option key={pos.id} value={pos.id}>{pos.label}</option>
                  ))}
                </select>
              </label>
              <label>
                Tratamento da logomarca
                <select value={form.logoModo || 'circulo'}
                  onChange={(e) => set('logoModo', e.target.value)}>
                  {LOGO_MODES.map((m) => (
                    <option key={m.id} value={m.id}>{m.label}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Tamanho da logomarca
              <input
                type="range" min="10" max="45" step="1" value={form.logoTamanho || 24}
                onChange={(e) => set('logoTamanho', Number(e.target.value))}
              />
            </label>
          </>
        )}

        <label>
          Chamada
          <input value={form.chamada} placeholder="Ex.: Culto especial"
            onChange={(e) => set('chamada', e.target.value)} />
        </label>
        <label>
          Tema da mensagem
          <input value={form.tema} placeholder="Ex.: A fé que move montanhas"
            onChange={(e) => set('tema', e.target.value)} />
        </label>
        <label>
          Versículo de apoio (opcional)
          <input value={form.versiculo} placeholder="Ex.: Mateus 17:20"
            onChange={(e) => set('versiculo', e.target.value)} />
        </label>
        <label>
          Nome de quem vai ministrar
          <input value={form.nome} placeholder="Ex.: Pr. João Silva"
            onChange={(e) => set('nome', e.target.value)} />
        </label>
        <div className="form-grid">
          <label>
            Dia
            <input type="date" value={form.data}
              onChange={(e) => set('data', e.target.value)} />
          </label>
          <label>
            Hora
            <input type="time" value={form.hora}
              onChange={(e) => set('hora', e.target.value)} />
          </label>
          <label>
            Local / igreja
            <input value={form.local} placeholder="Ex.: Igreja Central — Rua A, 123"
              onChange={(e) => set('local', e.target.value)} />
          </label>
        </div>
        <div className="form-grid">
          <label>
            Estilo de fundo
            <select value={form.estilo} onChange={(e) => set('estilo', e.target.value)}>
              {POSTER_STYLES.map((st) => (
                <option key={st.id} value={st.id}>{st.label}</option>
              ))}
            </select>
          </label>
          <label>
            Formato
            <select value={form.formato} onChange={(e) => set('formato', e.target.value)}>
              {POSTER_FORMATS.map((f) => (
                <option key={f.id} value={f.id}>{f.label}</option>
              ))}
            </select>
          </label>
        </div>
        {error && <p className="ai-error" role="alert">{error}</p>}
      </section>

      <section className="card">
        <h2>Prévia</h2>
        <canvas
          ref={canvasRef}
          className="poster-preview"
          aria-label="Prévia do cartaz"
          style={activePhoto ? { touchAction: 'none', cursor: 'grab' } : undefined}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        />
        <div className="row">
          <button type="button" className="btn primary" onClick={download}>
            <Icon name="download" size={17} /> Baixar imagem (PNG)
          </button>
          {canShare && (
            <button type="button" className="btn" onClick={share}>
              Compartilhar
            </button>
          )}
        </div>
        <p className="note">
          A imagem sai em {format.width}×{format.height}px, pronta para WhatsApp,
          Instagram ou impressão.
        </p>
      </section>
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
            : ' Plano concluído, parabéns!'}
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
