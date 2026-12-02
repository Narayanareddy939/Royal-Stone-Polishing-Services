import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon, InstagramIcon } from "./Socialicons";
import { NAV, BUSINESS } from "../data/site";
import { scrollToId } from "../lib/scroll";
import { openWhatsAppMessage, GENERAL_MESSAGE } from "../lib/whatsapp";
import { EASE } from "./Reveal";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const go = (id) => { setOpen(false); scrollToId(id); };
  const light = !scrolled && !open;

  return (
    <header
      data-testid="site-navbar"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-500 ${light ? "border-b border-transparent text-white" : "border-b border-[#171918]/10 bg-[#F7F5F0]/85 text-[#171918] backdrop-blur-xl"}`}
    >
      <nav className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8" aria-label="Main">
        <a href="#home" onClick={(e) => { e.preventDefault(); go("home"); }} data-testid="nav-logo" aria-label="Ravinder Marble Polishing Services home">
          <Logo className="hidden sm:flex" />
          <Logo compact className="sm:hidden" />
        </a>
        <ul className="hidden items-center gap-9 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={(e) => { e.preventDefault(); go(n.id); }}
                data-testid={`nav-link-${n.id}`}
                className="group relative text-sm font-medium tracking-wide"
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#B99A62] transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" data-testid="nav-instagram" className="hidden h-10 w-10 items-center justify-center rounded-full transition-colors hover:text-[#B99A62] lg:inline-flex">
            <InstagramIcon />
          </a>
          <button
            onClick={() => openWhatsAppMessage(GENERAL_MESSAGE)}
            data-testid="nav-whatsapp-btn"
            className="hidden items-center gap-2 rounded-full bg-[#B99A62] px-5 py-2.5 text-sm font-semibold text-[#171918] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#CDB37F] md:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp Inquiry
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            data-testid="mobile-menu-toggle"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            data-testid="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-[#171918] px-6 pb-10 pt-8 text-[#F7F5F0] lg:hidden"
            data-lenis-prevent
          >
            <ul className="space-y-1">
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }}>
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => { e.preventDefault(); go(n.id); }}
                    data-testid={`mobile-nav-link-${n.id}`}
                    className="flex items-baseline gap-4 border-b border-white/10 py-4"
                  >
                    <span className="text-xs text-[#B99A62]">0{i + 1}</span>
                    <span className="f-serif text-4xl">{n.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <button onClick={() => openWhatsAppMessage(GENERAL_MESSAGE)} data-testid="mobile-menu-whatsapp" className="flex items-center justify-center gap-2 rounded-full bg-[#B99A62] py-4 font-semibold text-[#171918]">
                <WhatsAppIcon /> WhatsApp Inquiry
              </button>
              <a href={`tel:${BUSINESS.phoneTel}`} data-testid="mobile-menu-call" className="flex items-center justify-center gap-2 rounded-full border border-white/25 py-4 font-semibold">
                <Phone className="h-5 w-5" /> Call {BUSINESS.phoneDisplay}
              </a>
              <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" data-testid="mobile-menu-instagram" className="flex items-center justify-center gap-2 py-3 text-sm text-zinc-300">
                <InstagramIcon className="h-4 w-4" /> Follow on Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
