import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, Gem, Building2, Layers, ClipboardCheck, HeartHandshake } from "lucide-react";
import { Reveal, Eyebrow, Img, EASE } from "./Reveal";
import { BENEFITS } from "../data/site";

const ICONS = [Sparkles, Gem, Building2, Layers, ClipboardCheck, HeartHandshake];

export default function WhyUs() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="about" ref={ref} data-testid="why-us-section" className="bg-[#171918] text-[#F7F5F0]">
      <div className="mx-auto grid max-w-[1680px] lg:grid-cols-2">
        <div className="relative min-h-[60svh] overflow-hidden lg:min-h-full">
          <motion.div
            initial={{ clipPath: "inset(12% 12% 12% 12% round 32px)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.4, ease: EASE }}
            className="absolute inset-0"
          >
            <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
              <Img name="lobby-gold" alt="Polished marble floor in a grand lobby with golden light" sizes="(max-width: 1024px) 100vw, 50vw" className="h-full w-full object-cover" />
            </motion.div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#171918]/70 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#171918]/40" />
          <p className="f-serif absolute bottom-8 left-6 right-6 text-3xl italic leading-tight sm:left-10 sm:text-4xl">“Every floor has a shine waiting underneath.”</p>
        </div>
        <div className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <Reveal>
            <Eyebrow dark>Why choose us</Eyebrow>
            <h2 className="f-serif mt-5 text-4xl leading-[1.05] sm:text-5xl lg:text-5xl">Careful hands. <em className="text-[#D8BE8A]">Honest work.</em></h2>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base">Ravinder Marble Polishing Services is a professional floor refinishing service in Hyderabad, offering marble polishing, marble restoration, granite polishing, floor cleaning and deep cleaning.</p>
          </Reveal>
          <ul className="mt-9 grid gap-x-8 sm:grid-cols-2">
            {BENEFITS.map((b, i) => {
              const Icon = ICONS[i];
              return (
                <Reveal as="li" key={b.title} delay={i * 0.06} className="group border-t border-white/12 py-5" >
                  <div data-testid={`benefit-${i}`} className="flex gap-4">
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B99A62]/50 text-[#D8BE8A] transition-[background-color,color] duration-500 group-hover:bg-[#B99A62] group-hover:text-[#171918]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="f-serif text-xl">{b.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-400">{b.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
