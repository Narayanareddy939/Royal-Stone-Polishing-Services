import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal, Eyebrow, Img, EASE } from "./Reveal";
import { WhatsAppIcon } from "./Socialicons";
import ServiceDialog from "./ServiceDialog";
import { MARBLE_SERVICES, CLEANING_SERVICES } from "../data/site";
import { openWhatsApp } from "../lib/whatsapp";

const TABS = [
  { id: "marble", label: "Marble & Stone", list: MARBLE_SERVICES },
  { id: "cleaning", label: "Cleaning", list: CLEANING_SERVICES },
];

const Row = ({ s, i, onHover, onMore }) => (
  <motion.li
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: Math.min(i, 8) * 0.04, ease: EASE }}
    onMouseEnter={onHover}
    data-testid={`service-card-${s.id}`}
    className="group grid grid-cols-[72px_1fr] gap-3 border-b border-[#171918]/10 py-5 sm:grid-cols-[104px_1fr] sm:gap-5 lg:grid-cols-[44px_88px_1fr]"
  >
    <span className="hidden pt-1 text-xs font-semibold text-[#7A6136] lg:block">{String(i + 1).padStart(2, "0")}</span>
    <div className="overflow-hidden rounded-2xl">
      <Img name={s.image} alt={s.title} sizes="120px" className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110" />
    </div>
    <div>
      <h3 className="f-serif text-xl leading-tight transition-colors group-hover:text-[#7A6136] sm:text-2xl">{s.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#4A4843]">{s.desc}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={onMore} data-testid={`service-learn-more-${s.id}`} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#171918]/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-[background-color,color] hover:bg-[#171918] hover:text-[#F7F5F0]">
          Learn More <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
        <button onClick={() => openWhatsApp(s.title)} data-testid={`service-whatsapp-${s.id}`} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#171918] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F5F0] transition-colors hover:bg-[#7A6136]">
          <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp Inquiry
        </button>
      </div>
    </div>
  </motion.li>
);

export default function Services() {
  const [tab, setTab] = useState("marble");
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);
  const list = TABS.find((t) => t.id === tab).list;
  const preview = list[active] ?? list[0];

  return (
    <section id="services" data-testid="services-section" className="bg-[#F7F5F0] px-4 py-20 text-[#171918] sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Our services</Eyebrow>
            <h2 className="f-serif mt-5 text-4xl leading-[1.05] sm:text-5xl lg:text-5xl">Marble polishing services in Hyderabad, <em className="text-[#7A6136]">for every stone.</em></h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div role="tablist" className="inline-flex rounded-full border border-[#171918]/15 p-1">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => { setTab(t.id); setActive(0); }}
                  data-testid={`services-tab-${t.id}`}
                  className={`relative min-h-[44px] rounded-full px-5 text-sm font-semibold transition-colors ${tab === t.id ? "text-[#F7F5F0]" : "text-[#171918]"}`}
                >
                  {tab === t.id && <motion.span layoutId="svc-tab" className="absolute inset-0 rounded-full bg-[#171918]" transition={{ duration: 0.5, ease: EASE }} />}
                  <span className="relative">{t.label} <span className="opacity-70">({t.list.length})</span></span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[32px] bg-[#171918]">
              <AnimatePresence initial={false}>
                <motion.div key={preview.image + preview.id} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE }} className="absolute inset-0">
                  <Img name={preview.image} alt={preview.title} sizes="40vw" className="h-full w-full object-cover" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171918]/85 to-transparent p-8 text-[#F7F5F0]">
                <p className="text-xs uppercase tracking-[0.24em] text-[#D8BE8A]">Now viewing</p>
                <p className="f-serif mt-2 text-3xl" data-testid="services-preview-title">{preview.title}</p>
              </div>
            </div>
          </div>
          <ul key={tab} className="border-t border-[#171918]/10 lg:col-span-7">
            {list.map((s, i) => (
              <Row key={s.id} s={s} i={i} onHover={() => setActive(i)} onMore={() => setOpen(s)} />
            ))}
          </ul>
        </div>
      </div>
      <ServiceDialog service={open} onClose={() => setOpen(null)} />
    </section>
  );
}
