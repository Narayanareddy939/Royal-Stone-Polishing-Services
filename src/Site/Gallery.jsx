import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import { Link } from "react-router-dom";
import Lightbox from "./Lightbox";
import { GALLERY, GALLERY_CATEGORIES } from "../data/site";

export default function Gallery({ preview = false, showHeading = true }) {
  const [category, setCategory] = useState("All");
  const [index, setIndex] = useState(null);
  const stripRef = useRef(null);
  const items = preview ? GALLERY.slice(0, 5) : category === "All" ? GALLERY : GALLERY.filter((item) => item.category === category);

  const moveStrip = (direction) => {
    stripRef.current?.scrollBy({ left: direction * stripRef.current.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="work" data-testid="gallery-section" className={`px-5 py-14 sm:px-7 sm:py-16 lg:px-8 lg:py-20 ${preview ? "bg-[#F5F2EC]" : "bg-[#D8D2C8]"}`}>
      <div className="mx-auto w-full">
        <div className={`mb-7 flex gap-5 ${preview ? "items-end justify-between" : "flex-col sm:flex-row sm:items-end sm:justify-between"}`}>
          {preview ? (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85D45]">Representative Stone Surfaces</p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-[#252925] sm:text-5xl">Our Work Gallery</h2>
            </div>
          ) : (
            <div className="flex flex-1 flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              {showHeading && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85D45]">Selected Stone Surfaces</p>
                  <h2 className="mt-2 font-serif text-4xl font-semibold text-[#252925] sm:text-5xl">Project Gallery</h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#454943]">Representative stone and interior photography. Each image shows a material or finish relevant to our services.</p>
                </div>
              )}
              <nav className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery filters">
                {GALLERY_CATEGORIES.map((item) => (
                  <button
                    key={item}
                    role="tab"
                    aria-selected={category === item}
                    onClick={() => setCategory(item)}
                    data-testid={`gallery-filter-${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`min-h-10 rounded-full border px-4 text-xs font-medium transition-colors ${category === item ? "border-[#A85D45] bg-[#A85D45] text-white shadow-[0_6px_16px_rgba(168,93,69,0.2)]" : "border-[#252925]/25 bg-transparent text-[#252925] hover:bg-white"}`}
                  >
                    {item}
                  </button>
                ))}
              </nav>
            </div>
          )}
          {preview && (
            <div className="hidden items-center gap-2 sm:flex">
              <button onClick={() => moveStrip(-1)} aria-label="Scroll gallery left" className="flex h-10 w-10 items-center justify-center border border-[#252925]/25 text-[#252925] hover:bg-[#252925] hover:text-white"><ArrowLeft className="h-4 w-4" /></button>
              <button onClick={() => moveStrip(1)} aria-label="Scroll gallery right" className="flex h-10 w-10 items-center justify-center border border-[#252925]/25 text-[#252925] hover:bg-[#252925] hover:text-white"><ArrowRight className="h-4 w-4" /></button>
            </div>
          )}
        </div>

        {preview ? (
          <div ref={stripRef} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
            {items.map((item, itemIndex) => (
              <button key={item.image} onClick={() => setIndex(itemIndex)} className="group relative aspect-[4/3] w-[82vw] shrink-0 snap-start overflow-hidden rounded-[20px] text-left shadow-[0_14px_32px_rgba(37,41,37,0.14)] sm:w-[42vw] lg:w-[calc((100%-2rem)/3)]" aria-label={`Open ${item.title}`}>
                <img src={`/images/${item.image}.webp`} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-[#252925]/70 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-white">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#D9A08B]">{item.category}</span>
                  <span className="mt-1 block font-serif text-xl">{item.title}</span>
                </span>
                <Expand className="absolute right-4 top-4 h-5 w-5 text-white opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            ))}
          </div>
        ) : (
          <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence initial={false}>
              {items.map((item, itemIndex) => (
                <motion.figure
                  key={item.image}
                  layout
                  initial={{ opacity: 0, y: 20, rotateX: -4 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: Math.min(itemIndex * 0.035, 0.2) }}
                  whileHover={{ y: -5, rotateY: -2, scale: 1.015 }}
                  style={{ transformPerspective: 900, transformStyle: "preserve-3d" }}
                  className="interactive-tilt m-0"
                >
                  <button
                    onClick={() => setIndex(itemIndex)}
                    data-testid={`gallery-item-${item.image}`}
                    className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-white text-left shadow-[0_14px_32px_rgba(37,41,37,0.14)]"
                    aria-label={`Open ${item.title}`}
                  >
                    <img src={`/images/${item.image}.webp`} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#252925]/75 via-transparent to-transparent opacity-90" />
                    <span className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#D9A08B]">{item.category}</span>
                      <span className="mt-1 block font-serif text-xl">{item.title}</span>
                    </span>
                    <Expand className="absolute right-4 top-4 h-5 w-5 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                  </button>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {preview && (
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-2" aria-label="Gallery slides">
              {items.map((item, itemIndex) => (
                <button
                  key={item.image}
                  type="button"
                  aria-label={`Go to gallery image ${itemIndex + 1}`}
                  onClick={() => stripRef.current?.children[itemIndex]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" })}
                  className="h-2 w-2 rounded-full bg-[#A85D45]/35 transition-colors hover:bg-[#A85D45]"
                />
              ))}
            </div>
            <Link to="/gallery" className="inline-flex items-center gap-2 text-sm font-semibold text-[#A85D45] hover:text-[#914B37]">View Full Gallery <ArrowRight className="h-4 w-4" /></Link>
          </div>
        )}
      </div>
      <Lightbox items={items} index={index} setIndex={setIndex} />
    </section>
  );
}
