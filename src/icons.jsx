/* Ícones SVG inline do Assistente Ministerial.
   Traço fino e consistente (estilo "linha"), cor herdada via currentColor.
   Nenhuma biblioteca externa: cada ícone é um conjunto de paths 24x24. */

const PATHS = {
  home: (
    <>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 10v9a1 1 0 0 0 1 1h3v-6h4v6h3a1 1 0 0 0 1-1v-9" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.5C10.6 5 8.6 4.2 5.8 4.2c-.7 0-1.3.1-1.8.2v14.4c.5-.1 1.1-.2 1.8-.2 2.8 0 4.8.8 6.2 2.3 1.4-1.5 3.4-2.3 6.2-2.3.7 0 1.3.1 1.8.2V4.4c-.5-.1-1.1-.2-1.8-.2-2.8 0-4.8.8-6.2 2.3Z" />
      <path d="M12 6.5v14.4" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9Z" />
      <path d="M18.6 15.8l.8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8Z" />
    </>
  ),
  scroll: (
    <>
      <path d="M7 4h11a2 2 0 0 1 2 2v11.5" />
      <path d="M7 4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2" />
      <path d="M7 19a2 2 0 0 1-2-2" />
      <path d="M9 9h7M9 13h5" />
    </>
  ),
  image: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="m4.5 17.5 4.8-4.8 3.2 3.2 2.8-2.8 4.2 4.4" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="2" />
      <rect x="13" y="4" width="7" height="7" rx="2" />
      <rect x="4" y="13" width="7" height="7" rx="2" />
      <rect x="13" y="13" width="7" height="7" rx="2" />
    </>
  ),
  books: (
    <>
      <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.7A1.7 1.7 0 0 0 5 19.7Z" />
      <path d="M5 19.5A1.5 1.5 0 0 1 6.5 18H19v3H6.5A1.5 1.5 0 0 1 5 19.5Z" />
      <path d="M9 7.5h6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20.5 20.5-4.6-4.6" />
    </>
  ),
  dove: (
    <>
      <path d="M20.5 5.5c-1.8-.4-3.7.1-5.2 1.3C14 5.6 12.3 5 10.6 5.3c.9.8 1.4 1.9 1.5 3.1-2.6.2-5 1.4-6.7 3.4L3 14.5l3.2-.4c-.6 1-1 2.2-1.1 3.4l2.3-1.6c1.9 1.7 4.4 2.4 6.9 2 3.4-.6 6-3.3 6.6-6.7.2-1.2.1-2.4-.3-3.5.9-.6 1.6-1.4 2-2.4-.7.3-1.4.4-2.1.2Z" />
      <circle cx="16.4" cy="8.6" r="0.4" fill="currentColor" stroke="none" />
    </>
  ),
  dictionary: (
    <>
      <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.7A1.7 1.7 0 0 0 5 19.7Z" />
      <path d="M5 19.5A1.5 1.5 0 0 1 6.5 18H19v3H6.5A1.5 1.5 0 0 1 5 19.5Z" />
      <path d="M10.2 12.8 12 7l1.8 5.8M10.9 10.9h2.2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3.5v4M16 3.5v4" />
      <path d="m9 15.5 2 2 4-4" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.8" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
    </>
  ),
  feather: (
    <>
      <path d="M20 4c-6-.6-12.5 3.5-14.6 10.2L4 20l5.8-1.4C16.5 16.5 20.6 10 20 4Z" />
      <path d="M4 20c2.5-6 6.5-10.5 12-13" />
    </>
  ),
  check: <path d="m4.5 12.5 5 5 10-11" />,
  chevron: <path d="m9 5 7 7-7 7" />,
  flame: (
    <path d="M12 3.2c.8 3-1.2 4.6-2.6 6.2C8 11 7 12.5 7 14.6A5.2 5.2 0 0 0 12.2 20 5.2 5.2 0 0 0 17.4 14.6c0-1.7-.7-3-1.6-4.2-.4 1-1.1 1.7-2.1 2.1.5-3.2-.2-6.7-1.7-9.3Z" />
  ),
  heart: (
    <path d="M12 20.3C6.4 16.6 3.5 13.4 3.5 9.9A4.7 4.7 0 0 1 8.2 5.2c1.6 0 3 .8 3.8 2a4.6 4.6 0 0 1 3.8-2 4.7 4.7 0 0 1 4.7 4.7c0 3.5-2.9 6.7-8.5 10.4Z" />
  ),
  star: (
    <path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8Z" />
  ),
  download: (
    <>
      <path d="M12 4v10.5m0 0 4.2-4.2M12 14.5 7.8 10.3" />
      <path d="M4.5 19.5h15" />
    </>
  ),
  share: (
    <>
      <path d="M12 15V4m0 0L8.2 7.8M12 4l3.8 3.8" />
      <path d="M5 13.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-5.5" />
    </>
  ),
  x: (
    <>
      <path d="M6 6l12 12M18 6L6 18" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 3.5V8h-4.5" />
    </>
  ),
  message: (
    <>
      <path d="M21 12a8 8 0 0 1-8 8c-1.4 0-2.8-.3-4-1L4 20l1.1-4.6A8 8 0 1 1 21 12Z" />
    </>
  ),
  file: (
    <>
      <path d="M7 3.5h6.5L18.5 8v12a1 1 0 0 1-1 1h-10.5a1 1 0 0 1-1-1Z" />
      <path d="M13.5 3.5V8h5M9.5 13h5M9.5 16.5h5" />
    </>
  ),
  save: (
    <>
      <path d="M5 4h11l3 3v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
      <path d="M8 4v5h7V4M8 20v-6h8v6" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.4 5.4l2.1 2.1M16.5 16.5l2.1 2.1M18.6 5.4l-2.1 2.1M7.5 16.5l-2.1 2.1" />
    </>
  ),
  volume: (
    <>
      <path d="M4 10v4h3.5L12 18.5v-13L7.5 10Z" />
      <path d="M15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10" />
    </>
  ),
  stop: <rect x="6.5" y="6.5" width="11" height="11" rx="2" />,
  cross: <path d="M12 3v18M6.5 9h11" />,
};

export function Icon({ name, size = 22, className = '' }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name] || PATHS.sparkles}
    </svg>
  );
}
