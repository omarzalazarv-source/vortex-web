const icons: Record<string, React.ReactNode> = {
  'document-management': <>
    <path d="M-25 -34H9L25 -18V34H-25Z M9 -34V-18H25" />
    <path d="M-13 -6H12 M-13 5H6 M-13 16H-2 M9 17L15 23L32 6" />
  </>,
  pos: <>
    <rect x="-36" y="-28" width="72" height="46" rx="5" />
    <path d="M-10 18V29M10 18V29M-22 29H22M-25 -16H-4M-25 -6H-12M-25 5H-4" />
    <rect x="7" y="-17" width="18" height="23" rx="2" />
  </>,
  payroll: <>
    <rect x="-35" y="-26" width="70" height="52" rx="5" />
    <circle cx="-14" cy="-7" r="7" />
    <path d="M-25 13C-25 -1 -3 -1 -3 13M5 -12H24 M5 0H19 M5 12H24" />
  </>,
  projects: <>
    <rect x="-36" y="-27" width="72" height="54" rx="5" />
    <path d="M-24 -13H-7M-10 0H18M-21 13H5" />
    <circle cx="-4" cy="-13" r="3" /><circle cx="21" cy="0" r="3" /><circle cx="8" cy="13" r="3" />
  </>,
  ai: <>
    <path d="M0 -36Q3 -4 35 0Q3 4 0 36Q-3 4 -35 0Q-3 -4 0 -36Z" fill="#aefdf4" fillOpacity=".75"/>
    <path d="M23 -34Q24 -22 36 -21Q24 -20 23 -8Q22 -20 10 -21Q22 -22 23 -34Z" />
  </>,
};

export default function ProductGlyph({ kind }: { kind: string }) {
  const film = 'film-' + kind;
  const rim = 'rim-' + kind;
  return <svg viewBox="0 0 320 268" fill="none" aria-hidden="true" className="product-glyph">
    <defs>
      <linearGradient id={film} x1="0" x2="1" y1="0" y2="1">
        <stop stopColor="#92ffe6" stopOpacity=".88" />
        <stop offset=".35" stopColor="#16b3b0" stopOpacity=".58" />
        <stop offset=".68" stopColor="#03566c" stopOpacity=".88" />
        <stop offset="1" stopColor="#2db7ac" stopOpacity=".7" />
      </linearGradient>
      <linearGradient id={rim} x1="0" x2=".6" y1="0" y2="1">
        <stop stopColor="#effffd" /><stop offset=".53" stopColor="#71efdc" /><stop offset="1" stopColor="#0d938c" />
      </linearGradient>
    </defs>
    <g transform="translate(160 93)">
      {[5,4,3,2,1,0].map(layer =>
        <g key={layer} transform={`translate(0 ${layer*17}) scale(1 .55) rotate(-45)`}>
          <rect x="-87" y="-87" width="174" height="174" rx="20" fill={`url(#${film})`} stroke={`url(#${rim})`} strokeWidth="2" opacity={1-layer*.135} />
          <rect x="-79" y="-79" width="158" height="158" rx="15" stroke="#99fff2" opacity=".3" />
          {!layer && <g stroke="#effffb" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" transform="scale(1.48)">{icons[kind]}</g>}
        </g>)}
    </g>
  </svg>;
}
