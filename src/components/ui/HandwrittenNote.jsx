const COLOR_MAP = {
  light: 'text-white/90',
  navy: 'text-navy',
  crimson: 'text-crimson',
};

function NoteArrow({ direction }) {
  if (direction === 'down-left') {
    return (
      <svg
        viewBox="0 0 64 40"
        className="mt-1 h-8 w-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M56 6 C38 8, 22 18, 10 34" />
        <path d="M10 21 L10 34 L22 31" />
      </svg>
    );
  }

  if (direction === 'down-right') {
    return (
      <svg
        viewBox="0 0 64 40"
        className="mt-1 h-8 w-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M8 6 C26 8, 42 18, 54 34" />
        <path d="M42 31 L54 34 L54 21" />
      </svg>
    );
  }

  if (direction === 'up-right') {
    return (
      <svg
        viewBox="0 0 64 40"
        className="mt-1 h-8 w-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M8 34 C26 30, 42 20, 54 6" />
        <path d="M42 7 L54 6 L52 18" />
      </svg>
    );
  }

  return null;
}

export default function HandwrittenNote({
  text,
  color = 'navy',
  arrow = 'none',
  rotate = '-rotate-6',
  className = '',
}) {
  return (
    <div
      className={`pointer-events-none select-none inline-flex flex-col items-center ${rotate} ${COLOR_MAP[color] || COLOR_MAP.navy} ${className}`}
      aria-hidden="true"
    >
      <span className="font-hand text-xl leading-none font-bold tracking-wide sm:text-2xl">
        {text}
      </span>
      <NoteArrow direction={arrow} />
    </div>
  );
}