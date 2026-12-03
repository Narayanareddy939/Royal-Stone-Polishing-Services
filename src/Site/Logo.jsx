import { Crown } from "lucide-react";

export const LogoMark = ({ className = "h-10 w-10" }) => (
  <span className={`relative inline-flex items-center justify-center text-[#C8856D] ${className}`} aria-hidden="true">
    <Crown className="h-full w-full stroke-[1.4]" />
  </span>
);

export const Logo = ({ compact = false, className = "" }) => (
  <span className={`inline-flex items-center gap-2.5 text-white ${className}`}>
    <LogoMark className="h-9 w-9 shrink-0" />
    <span className="flex flex-col leading-none">
      <span className="font-serif text-[1.1rem] font-semibold uppercase tracking-[0.07em] sm:text-xl">Royal Stone</span>
      {!compact && (
        <span className="mt-1 text-[8px] font-medium uppercase tracking-[0.25em] text-white/75">Polishing Services</span>
      )}
    </span>
  </span>
);
