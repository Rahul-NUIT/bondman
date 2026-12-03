/** Decorative, abstract growth illustration for the homepage hero (no data or figures). */
export default function HeroVisual() {
  return (
    <svg
      className="hero-visual"
      viewBox="0 0 520 440"
      width="520"
      height="440"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hv-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1C2C45" />
          <stop offset="1" stopColor="#121E31" />
        </linearGradient>
        <linearGradient id="hv-line" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#79A653" />
          <stop offset="1" stopColor="#D96638" />
        </linearGradient>
        <linearGradient id="hv-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#79A653" stopOpacity="0.28" />
          <stop offset="1" stopColor="#79A653" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="hv-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#D96638" stopOpacity="0.35" />
          <stop offset="1" stopColor="#D96638" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="400" cy="110" r="120" fill="url(#hv-glow)" />

      {/* Main card */}
      <rect x="40" y="60" width="420" height="300" rx="28" fill="url(#hv-card)" stroke="#2A3B56" />
      <g stroke="#2A3B56" strokeWidth="1">
        <line x1="80" y1="140" x2="420" y2="140" />
        <line x1="80" y1="200" x2="420" y2="200" />
        <line x1="80" y1="260" x2="420" y2="260" />
        <line x1="80" y1="320" x2="420" y2="320" />
      </g>
      <rect x="80" y="92" width="110" height="10" rx="5" fill="#2E415F" />
      <rect x="80" y="110" width="66" height="8" rx="4" fill="#24354F" />

      {/* Abstract growth area and lines */}
      <path
        d="M80 300 C 140 290, 160 250, 210 255 S 290 210, 320 195 S 380 150, 420 128 L 420 320 L 80 320 Z"
        fill="url(#hv-area)"
      />
      <path
        d="M80 300 C 140 290, 160 250, 210 255 S 290 210, 320 195 S 380 150, 420 128"
        fill="none"
        stroke="url(#hv-line)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M80 312 C 150 305, 190 290, 240 284 S 330 255, 420 232"
        fill="none"
        stroke="#B7C3CF"
        strokeOpacity="0.35"
        strokeWidth="2"
        strokeDasharray="6 8"
        strokeLinecap="round"
      />
      <circle cx="420" cy="128" r="9" fill="#0D1726" stroke="#D96638" strokeWidth="4" />
      <circle cx="320" cy="195" r="6" fill="#0D1726" stroke="#79A653" strokeWidth="3" />
      <circle cx="210" cy="255" r="6" fill="#0D1726" stroke="#79A653" strokeWidth="3" />

      {/* Floating goal card */}
      <g transform="translate(300 300)">
        <rect width="190" height="96" rx="20" fill="#F0F4F7" />
        <circle cx="38" cy="48" r="20" fill="#79A653" fillOpacity="0.15" />
        <path
          d="M29 49 l6 6 l12 -13"
          fill="none"
          stroke="#79A653"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="70" y="34" width="92" height="10" rx="5" fill="#0D1726" fillOpacity="0.8" />
        <rect x="70" y="54" width="64" height="8" rx="4" fill="#B7C3CF" />
      </g>

      {/* Ring echoing the logo mark */}
      <g transform="translate(70 30)">
        <circle cx="34" cy="34" r="34" fill="#162338" stroke="#2A3B56" />
        <path d="M34 14 A 20 20 0 1 1 15 40" fill="none" stroke="#D96638" strokeWidth="6" strokeLinecap="round" />
        <path
          d="M20 30 l-6 12 l12 -2"
          fill="none"
          stroke="#79A653"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
