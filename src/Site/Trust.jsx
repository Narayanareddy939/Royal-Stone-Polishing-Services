import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { Star, Building2, ClipboardCheck } from "lucide-react";
import { Reveal } from "./Reveal";
import { BUSINESS } from "../data/site";

const Counter = ({ to, decimals = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(to);
  useEffect(() => {
    if (!inView) return undefined;
    const c = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(v) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{val.toFixed(decimals)}</span>;
};

const ITEMS = [
  { key: "rating", value: <><Counter to={BUSINESS.rating} decimals={1} /><span className="text-[0.5em] text-[#5E5B55]">/5</span></>, label: "Google Rating", icon: <span className="flex text-[#B99A62]">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}</span> },
  { key: "reviews", value: <Counter to={BUSINESS.reviewCount} />, label: "Google Reviews", icon: <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A6136]">Google</span> },
  { key: "sectors", value: <span className="italic">Homes &amp; Offices</span>, label: "Residential & Commercial Services", icon: <Building2 className="h-4 w-4 text-[#7A6136]" /> },
  { key: "estimate", value: <span className="italic">Free</span>, label: "Estimation", icon: <ClipboardCheck className="h-4 w-4 text-[#7A6136]" /> },
];

export default function Trust() {
  return (
    <section id="trust" data-testid="trust-section" className="relative bg-[#F7F5F0] px-4 py-8 text-[#171918] sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <div className="mx-auto grid max-w-[1680px] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {ITEMS.map((it, i) => (
          <Reveal key={it.key} delay={i * 0.08} className="h-full">
            <div data-testid={`trust-card-${it.key}`} className="trust-card flex min-h-[148px] flex-col justify-between gap-4 rounded-2xl border border-[#171918]/10 px-4 py-5 sm:min-h-[168px] sm:px-5 sm:py-6 lg:min-h-[204px] lg:px-6 lg:py-7">
              <div data-testid={`trust-stat-${it.key}`}>
                <div className="mb-3">{it.icon}</div>
                <p className={`f-serif leading-[1.02] ${it.key === "rating" || it.key === "reviews" ? "text-[1.45rem] sm:text-3xl lg:text-4xl" : "text-[1.7rem] sm:text-4xl lg:text-5xl"}`}>{it.value}</p>
              </div>
              <p className="text-[10px] font-semibold uppercase leading-snug tracking-[0.14em] text-[#5E5B55] sm:text-xs sm:tracking-[0.16em]">{it.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
