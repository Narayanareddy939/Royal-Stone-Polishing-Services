import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Star } from "lucide-react";
import { EASE } from "./Reveal";
import HeroOrb, { CssOrb } from "./HeroOrb";
import { scrollToId } from "../lib/scroll";
import { BUSINESS } from "../data/site";

const LINES = [
  <>Bring Back the</>,
  <><em className="font-medium italic text-[#D8BE8A]">Beauty</em> of Your</>,
  <>Marble.</>,
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const onMove = (e) => {
    if (e.pointerType === "touch") return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="home" ref={ref} onPointerMove={onMove} data-testid="hero-section" className="hero-cursor relative flex min-h-[100svh] flex-col overflow-hidden bg-[#171918] text-white">
      <motion.div style={{ y: imgY }} className="absolute inset-x-0 -top-[4%] h-[112%]">
        <motion.img
          src="/images/hero-corridor.webp"
          srcSet="/images/hero-corridor-sm.webp 720w, /images/hero-corridor.webp 1600w"
          sizes="100vw"
          alt="Polished grey marble corridor floor reflecting light"
          fetchPriority="high"
          initial={{ scale: 1.16, filter: "grayscale(0.85) brightness(0.55) blur(5px)" }}
          animate={{ scale: 1.03, filter: "grayscale(0) brightness(1) blur(0px)" }}
          transition={{ duration: 2.6, ease: EASE }}
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(23,25,24,0.96)_8%,rgba(23,25,24,0.55)_55%,rgba(23,25,24,0.35))] lg:bg-[linear-gradient(to_right,rgba(23,25,24,0.94)_10%,rgba(23,25,24,0.6)_50%,rgba(23,25,24,0.15))]" />
      <motion.div
        aria-hidden="true"
        initial={{ x: "-110%" }}
        animate={{ x: "110%" }}
        transition={{ duration: 2.2, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
        className="pointer-events-none absolute inset-0 mix-blend-overlay"
        style={{ background: "linear-gradient(105deg, transparent 35%, rgba(255,248,230,0.55) 50%, transparent 65%)" }}
      />
      <div aria-hidden="true" className="hero-sheen pointer-events-none absolute inset-0 hidden lg:block" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1680px] flex-1 items-end gap-10 px-4 pb-28 pt-28 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:pb-24">
        <motion.div style={{ y: textY, opacity: fade }} className="lg:col-span-7">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease: EASE }} className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#D8BE8A]">
            <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.4, duration: 1.1, ease: EASE }} className="h-px w-12 origin-left bg-[#B99A62]" />
            Marble &amp; Stone Care · Hyderabad
          </motion.p>
          <h1 data-testid="hero-headline" className="f-serif text-[3.1rem] font-normal leading-[0.98] tracking-[-0.02em] sm:text-7xl lg:text-[6.4rem]">
            {LINES.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <motion.span className="block" initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ delay: 0.55 + i * 0.14, duration: 1.15, ease: EASE }}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.9, ease: EASE }} className="mt-7 max-w-xl text-base leading-relaxed text-zinc-200 sm:text-lg">
            Professional marble polishing, restoration and deep cleaning services that make your floors shine like new.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, duration: 0.9, ease: EASE }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => scrollToId("services")} data-testid="hero-explore-services-btn" className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F7F5F0] px-7 py-4 text-sm font-semibold text-[#171918] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-white">
              Explore Our Services
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </button>
            <button onClick={() => scrollToId("contact")} data-testid="hero-free-estimate-btn" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B99A62] px-7 py-4 text-sm font-semibold text-[#F7F5F0] transition-[background-color,color] duration-300 hover:bg-[#B99A62] hover:text-[#171918]">
              Get a Free Estimate
            </button>
          </motion.div>
          <motion.a
            href="#reviews"
            onClick={(e) => { e.preventDefault(); scrollToId("reviews"); }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}
            data-testid="hero-rating-badge"
            className="mt-10 inline-flex items-center gap-3 text-sm text-zinc-200"
          >
            <span className="flex text-[#D8BE8A]">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span>
            <span><strong className="text-white">{BUSINESS.rating}</strong> on Google · {BUSINESS.reviewCount} reviews</span>
          </motion.a>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.12, duration: 0.72, ease: EASE }} className="relative hidden h-[520px] lg:col-span-5 lg:block">
          <HeroOrb />
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.12, duration: 0.72, ease: EASE }} className="pointer-events-none absolute right-6 top-24 z-0 w-24 sm:w-32 lg:hidden">
        <CssOrb />
      </motion.div>

      <button onClick={() => scrollToId("trust")} aria-label="Scroll down" data-testid="hero-scroll-indicator" className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-zinc-300 sm:flex">
        Scroll
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </button>
    </section>
  );
}
