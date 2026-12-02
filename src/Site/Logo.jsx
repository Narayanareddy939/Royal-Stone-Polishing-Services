export const LogoMark = ({ className = "h-10 w-10" }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="rm-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#D8BE8A" />
        <stop offset="1" stopColor="#B99A62" />
      </linearGradient>
    </defs>
    <path d="M24 2 46 24 24 46 2 24Z" fill="none" stroke="url(#rm-gold)" strokeWidth="1.4" />
    <path d="M24 7 41 24 24 41 7 24Z" fill="currentColor" opacity="0.06" />
    <path d="M9 29c6-3 9-1 13-5s9-4 17-3" fill="none" stroke="#B99A62" strokeWidth="0.7" opacity="0.7" />
    <text x="24" y="31" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontSize="22" fontWeight="600" fill="currentColor">R</text>
  </svg>
);

export const Logo = ({ compact = false, className = "" }) => (
  <span className={`flex items-center gap-3 ${className}`}>
    <LogoMark className="h-10 w-10 shrink-0" />
    <span className="flex flex-col leading-none">
      <span className="f-serif text-2xl font-semibold tracking-tight">Ravinder</span>
      {!compact && (
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] opacity-75">Marble Polishing Services</span>
      )}
    </span>
  </span>
);
