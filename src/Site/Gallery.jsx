import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand } from "lucide-react";
import { Reveal, Eyebrow, Img, EASE } from "./Reveal";
import Lightbox from "./Lightbox";
import { GALLERY, GALLERY_CATEGORIES } from "../data/site";

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [index, setIndex] = useState(null);
  const items = cat === "All" ? GALLERY : GALLERY.filter((g) => g.category === cat);

  return (
    <section id="work" data-testid="gallery-section" className="bg-[#EFECE6] px-4 py-20 text-[#171918] sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1680px]">
        <Reveal>
          <Eyebrow>Our work</Eyebrow>
          <h2 className="f-serif mt-5 max-w-3xl text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">Surfaces that <em className="text-[#7A6136]">catch the light.</em></h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Gallery categories">
            {GALLERY_CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                data-testid={`gallery-filter-${c.toLowerCase().replace(/\s+/g, "-")}`}
                className={`min-h-[44px] shrink-0 rounded-full border px-5 text-sm font-medium transition-[background-color,color,border-color] duration-300 ${cat === c ? "border-[#171918] bg-[#171918] text-[#F7F5F0]" : "border-[#171918]/20 hover:border-[#171918]"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>
        <motion.div layout className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          <AnimatePresence initial={false}>
            {items.map((g) => (
              <motion.figure
                layout
                key={g.image}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mb-5 break-inside-avoid"
              >
                <button
                  onClick={() => setIndex(items.indexOf(g))}
                  data-testid={`gallery-item-${g.image}`}
                  className={`group relative block w-full overflow-hidden rounded-[22px] ${g.ratio}`}
                  aria-label={`Open ${g.title}`}
                >
                  <Img name={g.image} alt={g.title} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110" />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#171918]/75 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute right-4 top-4 flex h-10 w-10 scale-75 items-center justify-center rounded-full bg-[#F7F5F0] text-[#171918] opacity-0 transition-[opacity,transform] duration-500 group-hover:scale-100 group-hover:opacity-100"><Expand className="h-4 w-4" /></span>
                  <figcaption className="absolute bottom-0 left-0 p-5 text-left text-[#F7F5F0]">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D8BE8A]">{g.category}</span>
                    <span className="f-serif mt-1 block text-xl leading-tight">{g.title}</span>
                  </figcaption>
                </button>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <Lightbox items={items} index={index} setIndex={setIndex} />
    </section>
  );
}
