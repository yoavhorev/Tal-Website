const RADIAL_STROKES = [
  "var(--color-accent-blue)",
  "var(--color-accent-green)",
  "var(--color-accent-purple)",
] as const;

/** Deterministic jitter so SSR and client match */
function j(n: number, mag: number) {
  return Math.sin(n * 2.1733 + 0.812) * Math.cos(n * 1.3077) * mag;
}

export function GentleEyeBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
      aria-hidden
    >
      <svg
        className="h-[min(100vw,820px)] w-[min(100vw,820px)] max-w-none"
        viewBox="0 0 280 168"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="presentation"
      >
        <defs>
          <linearGradient id="eye-street-wash" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-mint)" stopOpacity="0.35" />
            <stop offset="45%" stopColor="var(--color-sky)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--color-lavender)" stopOpacity="0.34" />
          </linearGradient>
          <radialGradient id="eye-overspray" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="var(--color-sky)" stopOpacity="0.45" />
            <stop offset="70%" stopColor="var(--color-lavender)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--color-mint)" stopOpacity="0" />
          </radialGradient>
          <pattern id="eye-halftone" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="1.2" cy="1.2" r="0.9" fill="var(--color-ink)" fillOpacity="0.07" />
            <circle cx="3.7" cy="3.7" r="0.65" fill="var(--color-ink)" fillOpacity="0.05" />
          </pattern>
          <filter
            id="eye-marker-rough"
            x="-8%"
            y="-8%"
            width="116%"
            height="116%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="1.35" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="eye-spray-soft" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="eye-upper-lid-fill" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="var(--color-lavender)" stopOpacity="0.38" />
            <stop offset="55%" stopColor="var(--color-mint)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--color-sky)" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="eye-lower-lid-fill" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="var(--color-mint)" stopOpacity="0.26" />
            <stop offset="45%" stopColor="var(--color-sky)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--color-lavender)" stopOpacity="0.32" />
          </linearGradient>
          <clipPath id="eye-clip-fissure">
            <path d="M34 82C59 50 96 36 140 36C184 36 221 50 246 82C220 114 183 128 140 128C97 128 60 114 34 82Z" />
          </clipPath>
        </defs>

        {/* Wall haze + overspray */}
        <ellipse cx="140" cy="78" rx="118" ry="72" fill="url(#eye-overspray)" opacity={0.85} />
        <rect
          x="0"
          y="0"
          width="280"
          height="168"
          fill="url(#eye-halftone)"
          clipPath="url(#eye-clip-fissure)"
          opacity={0.9}
        />

        <g filter="url(#eye-marker-rough)">
          {/* Fill */}
          <path
            d="M34 82C59 50 96 36 140 36C184 36 221 50 246 82C220 114 183 128 140 128C97 128 60 114 34 82Z"
            fill="url(#eye-street-wash)"
          />
          {/* Eyelid volumes — outside palpebral opening */}
          <path
            d="M34 82C59 50 96 36 140 36C184 36 221 50 246 82L252 70C225 30 185 10 140 8C95 10 55 30 28 70L34 82Z"
            fill="url(#eye-upper-lid-fill)"
            stroke="var(--color-ink)"
            strokeWidth="1.15"
            strokeLinejoin="round"
            strokeOpacity={0.14}
          />
          <path
            d="M246 82C220 114 183 128 140 128C97 128 60 114 34 82L28 94C55 134 95 152 140 154C185 152 225 134 252 94L246 82Z"
            fill="url(#eye-lower-lid-fill)"
            stroke="var(--color-ink)"
            strokeWidth="1.05"
            strokeLinejoin="round"
            strokeOpacity={0.12}
          />
          {/* Upper lid lashes */}
          <path
            d="M58 52l-2.5-6.5M76 43l-2-7M94 38.5l-1.5-6.8M112 36.5l-0.8-6.5M128 36l0-6.2M152 36l0.8-6.5M170 37.5l1.6-6.8M188 41l2.2-7M206 48l2.8-6.2"
            stroke="var(--color-ink)"
            strokeWidth="0.95"
            strokeLinecap="round"
            strokeOpacity={0.32}
          />
          {/* Lower lid — short cilia */}
          <path
            d="M72 112l-1.2 4.8M92 120l-0.8 4.2M112 124.5l0 4M130 126.2l0 3.8M150 126l0.6 3.9M170 123.5l1.2 4.3M192 118l1.8 4.6"
            stroke="var(--color-ink)"
            strokeWidth="0.72"
            strokeLinecap="round"
            strokeOpacity={0.22}
          />
          {/* Fat marker understroke */}
          <path
            d="M34 82C59 50 96 36 140 36C184 36 221 50 246 82C220 114 183 128 140 128C97 128 60 114 34 82Z"
            stroke="var(--color-ink)"
            strokeWidth="5.2"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeOpacity={0.14}
          />
          <path
            d="M34 82C59 50 96 36 140 36C184 36 221 50 246 82C220 114 183 128 140 128C97 128 60 114 34 82Z"
            stroke="var(--color-ink)"
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeOpacity={0.22}
          />
          {/* Pop outline */}
          <path
            d="M34 82C59 50 96 36 140 36C184 36 221 50 246 82C220 114 183 128 140 128C97 128 60 114 34 82Z"
            stroke="var(--color-accent-blue)"
            strokeWidth="2.35"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeOpacity={0.78}
          />
          {/* Highlight slash */}
          <path
            d="M52 58C78 44 108 40 138 41"
            stroke="white"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeOpacity={0.35}
          />

          {/* Lids — looser hand */}
          <path
            d="M54 60C81 43 110 38 140 38C170 38 199 43 226 60"
            stroke="var(--color-accent-green)"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeOpacity={0.72}
          />
          <path
            d="M54 104C81 121 110 126 140 126C170 126 199 121 226 104"
            stroke="var(--color-accent-green)"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeOpacity={0.64}
          />

          {/* Limbus — imperfect ellipse as path */}
          <path
            d="M168 78C168 92.5 155.5 104 140 104C124.5 104 112 92.5 112 78C112 63.5 124.5 52 140 52C155.5 52 168 63.5 168 78Z"
            stroke="var(--color-accent-purple)"
            strokeWidth="1.85"
            strokeOpacity={0.76}
          />

          {/* Radial spokes — uneven lengths */}
          {Array.from({ length: 18 }, (_, i) => {
            const a = (i / 18) * Math.PI * 2 - Math.PI / 2;
            const r0 = 10 + j(i, 1.1);
            const r1 = 27 + j(i + 9, 1.8);
            const x1 = 140 + Math.cos(a) * r0;
            const y1 = 78 + Math.sin(a) * r0 * 0.96;
            const x2 = 140 + Math.cos(a) * r1;
            const y2 = 78 + Math.sin(a) * r1 * 0.96;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={RADIAL_STROKES[i % 3]}
                strokeWidth={0.85 + (i % 3) * 0.15}
                strokeLinecap="round"
                strokeOpacity={0.62}
              />
            );
          })}

          {/* Scratch tags through iris */}
          <path
            d="M118 64L158 92M124 94L156 62"
            stroke="var(--color-ink)"
            strokeWidth="0.55"
            strokeOpacity={0.18}
            strokeLinecap="round"
          />

          <circle
            cx="140"
            cy="78"
            r="10.2"
            stroke="var(--color-ink-muted)"
            strokeWidth="1.35"
            strokeOpacity={0.72}
          />
          <circle
            cx="140"
            cy="78"
            r="5.2"
            fill="var(--color-accent-purple)"
            fillOpacity={0.5}
            stroke="var(--color-ink)"
            strokeWidth="0.45"
            strokeOpacity={0.25}
          />

          <line
            x1="140"
            y1="38"
            x2="140"
            y2="126"
            stroke="var(--color-accent-blue)"
            strokeWidth="0.85"
            strokeDasharray="5 7 2 7"
            strokeOpacity={0.42}
            strokeLinecap="round"
          />
          <path
            d="M34 82H18M246 82H262"
            stroke="var(--color-accent-blue)"
            strokeWidth="1.1"
            strokeLinecap="square"
            strokeOpacity={0.58}
          />
        </g>

        {/* Drips + splatter outside rough filter so they stay crisp */}
        <g opacity={0.55}>
          <path
            d="M137 124c-1 8-2 14-2.5 18.5M141 125c0.5 7 1.5 13 3 17"
            stroke="var(--color-accent-purple)"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeOpacity={0.65}
          />
          <path
            d="M122 118q1 8 2.5 17.5M154 119q-0.5 7 -0.5 15"
            stroke="var(--color-accent-blue)"
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeOpacity={0.45}
          />
          <circle cx="108" cy="48" r="2.8" fill="var(--color-accent-green)" fillOpacity={0.35} />
          <circle cx="178" cy="54" r="1.9" fill="var(--color-sky)" fillOpacity={0.5} />
          <circle cx="186" cy="112" r="2.2" fill="var(--color-lavender)" fillOpacity={0.4} />
          <circle cx="96" cy="102" r="1.4" fill="var(--color-accent-blue)" fillOpacity={0.35} />
          <ellipse
            cx="228"
            cy="76"
            rx="4"
            ry="2.2"
            fill="var(--color-mint)"
            fillOpacity={0.3}
            transform="rotate(-18 228 76)"
          />
        </g>

        {/* Soft spray halo */}
        <ellipse
          cx="140"
          cy="80"
          rx="92"
          ry="58"
          fill="var(--color-sky)"
          fillOpacity="0.08"
          filter="url(#eye-spray-soft)"
        />
      </svg>
    </div>
  );
}
