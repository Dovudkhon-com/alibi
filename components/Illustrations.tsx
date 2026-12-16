export function Brand() {
  return (
    <svg aria-hidden="true" viewBox="0 0 56 48" fill="currentColor">
      <path d="M10 21 16 5Q18 1 23 3L28 5 35 3Q39 2 41 7L46 21Q56 23 55 26C53 31 3 31 1 26Q0 23 10 21" />
      <path d="M12 16Q28 20 44 16L46 21Q28 24 10 21" fill="var(--accent)" />
      <path d="M7 32Q15 30 28 33Q40 30 49 32L48 37C47 48 32 49 30 38Q28 35 26 38C24 49 9 48 8 37Z" />
    </svg>
  );
}

export function SpyHat() {
  return (
    <g transform="rotate(-5 120 45)">
      <path fill="var(--hat)" d="M74 44 87 11Q89 5 97 6l20 5 21-6Q148 2 151 12l12 31Z" />
      <path d="M97 12q12 1 19 6m31 3-3-9" stroke="white" opacity=".38" />
      <path fill="var(--band)" d="m79 31-5 12q44 9 89 0l-5-13q-40 9-79 1Z" />
      <path fill="var(--hat)" d="M76 41Q120 50 161 40q21 0 21 6c2 11-122 11-124 2q-1-5 18-7Z" />
      <path d="M66 48q8 2 20 2" stroke="white" opacity=".55" strokeWidth="2" />
    </g>
  );
}

export function Spy({ silly }: { silly: boolean }) {
  return (
    <svg aria-hidden="true" className="spy" viewBox="0 0 240 152" fill="none" stroke="#162846" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="120" cy="144" rx="88" ry="5" fill="var(--wash)" stroke="none" />
      <g stroke="var(--accent)" strokeWidth="3.5">
        <path d="m39 51-10-4m18-7-8-12m19 5-2-7M198 94l10-6m-11 17 8 1" />
        <path d="M195 25q0 11 10 11-10 1-10 12-1-11-11-12 10 0 11-11Z" fill="var(--accent)" />
        <path d="M26 95v12m-6-6h12m183-43v8m-4-4h8" />
      </g>
      <path fill="#42557b" d="M82 85 68 66l31 5h44l28-8-11 27 18 40H67Z" />
      <path fill="#ffcb99" d="M85 55c-18-6-13 20 1 18l10 27h48l11-28c14 3 17-23 0-17V36H85Z" />
      <path fill="#172844" d="M82 49h76l-3 16-6-6-61 3-4 5Z" />
      {silly ? (
        <g>
          <circle cx="102" cy="64" r="16" fill="white" />
          <circle cx="138" cy="62" r="20" fill="white" />
          <circle cx="109" cy="64" r="5" fill="#162846" />
          <circle cx="131" cy="70" r="6" fill="#162846" />
          <circle cx="119" cy="79" r="10" fill="#ff547e" />
        </g>
      ) : (
        <g>
          <path d="M78 55q15-7 42-1 26-6 42 1l-2 5-4 1c-1 22-29 22-32 2q-4-5-8 0c-4 20-31 20-32-2l-5-1Z" fill="#162846" />
          <path d="m93 65 6-7m0 11 9-11m25 7 6-7m0 11 9-11" stroke="#63789a" strokeWidth="3" />
          <path d="m119 68-4 6 5 1" strokeWidth="2.2" />
        </g>
      )}
      <SpyHat />
      <path fill="#dce8fb" d="m54 82 9 57 57 6 57-7 10-60-65 10Z" />
      <path fill="#fff" d="M120 90q22-17 70-16l-13 61q-29-2-57 10-23-12-57-10L49 74q43-2 71 16Z" />
      <path fill="#eaf1ff" d="M120 90q22-17 70-16l-13 61q-29-2-57 10Z" />
      <path d="M60 84q23-1 50 10m20 0q23-10 48-10" strokeWidth="4.5" />
      <path d="M64 93q12 0 21 3l4 19-21-3Z" fill="var(--wash)" strokeWidth="2" />
      <path d="m70 106 4-5 4 5 3-2 4 6" strokeWidth="1.8" />
      <path d="m93 99 16 5m-15 2 16 5m-14 2 15 5m-42 3q24 1 42 8m18-26 14-5m-15 12 14-5m-14 12 13-5m-13 14q19-8 41-9m-18-21 23-4m-24 12 22-4m-23 12 21-4" stroke="#7387a5" strokeWidth="2.6" />
      <path fill="#ffcb99" d="M52 102q-10-1-10 9l5 14q4 6 16 0l6-4q3-4-2-6 4-6-3-7 1-6-6-5l-6 1Zm135 0q10-2 11 8l-4 13q-6 8-18 1l-5-4q-3-4 2-6-4-6 3-7-1-6 6-5l6 1Z" />
      <path strokeWidth="2" d="m64 108-8 3m11 4-8 3m117-11 8 3m-11 4 8 3" />
    </svg>
  );
}

export function Sun() {
  return (
    <svg aria-hidden="true" className="sun" viewBox="0 0 60 60" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path stroke="#df9021" strokeWidth="3" d="M30 4v5m0 42v5M4 30h5m42 0h5M11 11l4 4m30 30 4 4M11 49l4-4m30-30 4-4" />
      <circle cx="30" cy="30" r="16" stroke="#df9021" strokeWidth="2.5" fill="#ffd457" />
      <path d="M23 22q-3 2-3 6" strokeWidth="3" stroke="white" />
      <path d="M25 29v2m10-2v2m-8 5q3 3 6 0" stroke="#583c26" strokeWidth="2.5" />
    </svg>
  );
}

export function Doodles() {
  return (
    <div aria-hidden="true" className="doodles pointer-events-none">
      <svg className="plane" viewBox="0 0 240 180" fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
        <path d="M-2 157C85 180 117 66 61 99S104 185 148 82" strokeDasharray="7 8" strokeWidth="2.2" />
        <g transform="rotate(-10 172 47)" strokeWidth="3">
          <path fill="white" d="m117 40 99-24-41 75-15-26Z" />
          <path fill="var(--wash)" d="m148 57 68-41-56 49-13 17Z" />
          <path fill="currentColor" d="m147 82 18-10-5-7Z" />
        </g>
      </svg>
      <svg className="clock" viewBox="0 0 160 140" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <g transform="rotate(15 80 70)">
          <path d="m58 91-7 14m48-14 8 14M78 36V26m-6 0h12" />
          <path fill="var(--wash)" d="M37 48C21 30 49 8 63 25Zm82 0c16-18-12-40-26-23Z" />
          <circle cx="78" cy="68" r="35" fill="white" />
          <path d="M78 41v3m0 48v3M51 68h3m48 0h3M78 50v18l14 6" />
          <circle cx="78" cy="68" r="2" fill="currentColor" />
          <path d="M25 18q-8 6-8 16m17-24q-4 0-6 2m103 6q9 6 9 16m-3-23q10 6 11 15M43 115l69-3" />
        </g>
      </svg>
    </div>
  );
}
