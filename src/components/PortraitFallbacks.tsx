/** Illustrated stand-ins used only when a portrait file fails to load. */

export function AutumnFallback() {
  return (
    <svg
      viewBox="0 0 800 1000"
      className="h-full w-full"
      role="img"
      aria-label="Illustrated autumn yard placeholder"
    >
      <defs>
        <linearGradient id="autumn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9ebbd8" />
          <stop offset="55%" stopColor="#f3e7d4" />
          <stop offset="100%" stopColor="#e7f0c8" />
        </linearGradient>
        <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fba62" />
          <stop offset="100%" stopColor="#5d8a42" />
        </linearGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#autumn-sky)" />
      <ellipse cx="180" cy="250" rx="210" ry="160" fill="#d6b23a" opacity="0.85" />
      <path d="M120 80 C 160 280 90 420 70 620" stroke="#6d7a32" strokeWidth="8" fill="none" />
      <path d="M150 140 C 210 300 160 460 190 640" stroke="#8a9338" strokeWidth="6" fill="none" />
      <path d="M200 120 C 250 320 230 480 280 660" stroke="#a3a044" strokeWidth="5" fill="none" />
      <rect x="430" y="360" width="280" height="250" rx="6" fill="#8d4b45" />
      <polygon points="410,370 570,230 730,370" fill="#4d403c" />
      <rect x="560" y="180" width="36" height="90" fill="#6a403c" />
      <rect x="480" y="430" width="54" height="70" fill="#f4e2b0" />
      <rect x="620" y="430" width="54" height="70" fill="#f4e2b0" />
      <rect x="545" y="500" width="50" height="110" fill="#3d2c28" />
      <path d="M0 640 C 200 600 400 700 800 620 L 800 1000 L 0 1000 Z" fill="url(#lawn)" />
      <path d="M80 1000 L 260 760 L 520 1000 Z" fill="#c5b8ae" />
      <circle cx="220" cy="760" r="10" fill="#d07a32" />
      <circle cx="300" cy="820" r="8" fill="#c4472f" />
      <circle cx="140" cy="880" r="9" fill="#e0a23a" />
      <circle cx="420" cy="900" r="7" fill="#b85a28" />
      <circle cx="640" cy="840" r="11" fill="#d07a32" />
      <circle cx="700" cy="930" r="8" fill="#e0a23a" />
    </svg>
  );
}

export function LibraryFallback() {
  return (
    <svg
      viewBox="0 0 640 800"
      className="h-full w-full"
      role="img"
      aria-label="Illustrated library nook placeholder"
    >
      <defs>
        <linearGradient id="lib" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2a28" />
          <stop offset="100%" stopColor="#1b1214" />
        </linearGradient>
        <radialGradient id="lamp" cx="70%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#f0c27a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f0c27a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="800" fill="url(#lib)" />
      <rect x="40" y="70" width="250" height="520" rx="8" fill="#2a1c1a" />
      {Array.from({ length: 8 }).map((_, shelf) => (
        <g key={shelf}>
          <rect x="58" y={110 + shelf * 58} width="214" height="8" fill="#4a342c" />
          {Array.from({ length: 9 }).map((__, book) => (
            <rect
              key={book}
              x={66 + book * 22}
              y={78 + shelf * 58}
              width="16"
              height="32"
              rx="1"
              fill={["#8d3d4a", "#d2a24a", "#3f6d62", "#c46a4a", "#6d4e8a", "#d8d0c4", "#a33d55", "#4d6f8a", "#b7a15a"][book]}
            />
          ))}
        </g>
      ))}
      <ellipse cx="460" cy="250" rx="180" ry="160" fill="url(#lamp)" />
      <path d="M360 470 h220 v40 h-40 l-20 150 h-100 l-20-150 h-40z" fill="#c4a15a" />
      <path d="M390 660 h160 v70 h-160z" fill="#a4843e" />
      <path d="M430 500 h70 v28 h-70z" fill="#f4efe4" />
      <path d="M465 500 v28" stroke="#d9d0c2" strokeWidth="2" />
    </svg>
  );
}
