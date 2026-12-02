import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { WhatsAppIcon } from "./Socialicons";
import { openWhatsApp } from "../lib/whatsapp";
import { EASE } from "./Reveal";

export default function Lightbox({ items, index, setIndex }) {
  const item = index === null ? null : items[index];
  const step = (d) => setIndex((i) => (i + d + items.length) % items.length);

  useEffect(() => {
    if (index === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  });

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="lb"
          data-testid="gallery-lightbox"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex flex-col bg-[#0F1110]/95 text-[#F7F5F0] backdrop-blur-md"
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <span className="text-xs uppercase tracking-[0.24em] text-[#D8BE8A]">{item.category} · {index + 1}/{items.length}</span>
            <button onClick={() => setIndex(null)} aria-label="Close" data-testid="lightbox-close-btn" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:bg-white/10"><X className="h-5 w-5" /></button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 sm:px-20">
            <motion.img
              key={item.image}
              src={`/images/${item.image}.webp`}
              alt={item.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(e, info) => { if (info.offset.x < -60) step(1); if (info.offset.x > 60) step(-1); }}
              className="max-h-[70svh] max-w-full rounded-2xl object-contain"
            />
            <button onClick={() => step(-1)} aria-label="Previous" data-testid="lightbox-prev-btn" className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 hover:bg-white/10 sm:flex"><ChevronLeft /></button>
            <button onClick={() => step(1)} aria-label="Next" data-testid="lightbox-next-btn" className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 hover:bg-white/10 sm:flex"><ChevronRight /></button>
          </div>
          <div className="flex flex-col items-center gap-4 px-5 pb-8 pt-4 text-center sm:flex-row sm:justify-between sm:px-8">
            <p className="f-serif text-2xl">{item.title}</p>
            <div className="flex gap-2">
              <button onClick={() => step(-1)} aria-label="Previous" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 sm:hidden"><ChevronLeft /></button>
              <button onClick={() => openWhatsApp(`${item.category} polishing (like the "${item.title}" photo)`)} data-testid="lightbox-whatsapp-btn" className="inline-flex items-center gap-2 rounded-full bg-[#B99A62] px-5 py-3 text-sm font-semibold text-[#171918]">
                <WhatsAppIcon className="h-4 w-4" /> Enquire about this finish
              </button>
              <button onClick={() => step(1)} aria-label="Next" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 sm:hidden"><ChevronRight /></button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
