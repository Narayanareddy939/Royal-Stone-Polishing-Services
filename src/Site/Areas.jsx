import { MapPin, Navigation } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { AREAS, BUSINESS, MAPS_DIRECTIONS } from "../data/site";
import { openWhatsAppMessage, areaMessage } from "../lib/whatsapp";

export default function Areas() {
  return (
    <section id="areas" data-testid="areas-section" className="relative overflow-hidden bg-[#252925] px-5 py-24 text-[#F5F2EC] sm:px-8 lg:px-12 lg:py-36">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "url(/images/tex-grey-sm.webp)", backgroundSize: "cover" }} />
      <div className="relative mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow dark>Service areas</Eyebrow>
          <h2 className="f-serif mt-5 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">Across <em className="text-[#C8856D]">Hyderabad.</em></h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">Based in Yousufguda, we provide marble and stone polishing services across Hyderabad. Contact us to discuss your floor.</p>
          <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" data-testid="areas-directions-link" className="mt-9 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#A85D45] px-6 text-sm font-semibold transition-[background-color,color] hover:bg-[#A85D45] hover:text-[#252925]">
            <Navigation className="h-4 w-4" /> Get directions to our office
          </a>
          <p className="mt-5 flex items-start gap-2 text-sm text-zinc-400"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A85D45]" /> Based in {BUSINESS.addressLines[1]} Hyderabad, Telangana 500045</p>
        </Reveal>
        <div className="lg:col-span-7">
          <ul className="flex flex-wrap gap-2.5 sm:gap-3">
            {AREAS.map((a, i) => (
              <Reveal as="li" key={a} delay={Math.min(i * 0.02, 0.4)} y={14}>
                <button
                  onClick={() => openWhatsAppMessage(areaMessage(a))}
                  data-testid={`area-chip-${a.toLowerCase().replace(/\s+/g, "-")}`}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 px-4 text-sm transition-[background-color,color,border-color] duration-300 hover:border-[#A85D45] hover:bg-[#A85D45] hover:text-[#252925] sm:px-5 sm:text-base"
                >
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#A85D45] transition-colors group-hover:bg-[#252925]" />
                  {a}
                </button>
              </Reveal>
            ))}
          </ul>
          <p className="mt-8 text-xs text-zinc-400">Availability can vary by area and date. Please confirm with us before booking.</p>
        </div>
      </div>
    </section>
  );
}
