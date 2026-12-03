import { ArrowUpRight, Gem, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "./Hero";
import Trust from "./Trust";
import Services from "./Services";
import WhyUs from "./WhyUs";
import Gallery from "./Gallery";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Trust />
      <Services />
      <WhyUs />
      <Gallery preview />
      <section className="relative isolate overflow-hidden bg-[#252925] text-white">
        <img src="/images/tex-carrara.webp" alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-[#252925]/75" />
        <div className="grid w-full items-center gap-10 px-5 py-16 sm:px-7 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9A08B]">A considered finish for every stone</p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">Ready to restore the beauty of your stone surfaces?</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">Contact us today to discuss your floor and request a site visit and quotation.</p>
            <Link to="/contact" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#A85D45] px-7 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(168,93,69,0.22)] transition-colors hover:bg-[#914B37]">
              Get a Free Quote Now <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3 border-t border-white/25 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {[
              { icon: <Gem />, label: "Stone-specific care" },
              { icon: <ShieldCheck />, label: "Careful workmanship" },
              { icon: <Sparkles />, label: "A lasting finish" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-start gap-3 text-sm text-white/85">
                <span className="text-[#D9A08B]">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
