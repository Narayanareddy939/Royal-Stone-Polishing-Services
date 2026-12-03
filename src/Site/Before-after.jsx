import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

const COMPARISONS = [
  {
    id: "marble-floor",
    before: "/images/before.webp",
    after: "/images/after.webp",
    title: "Marble floor polishing",
    beforeAlt: "Marble floor before polishing",
    afterAlt: "Marble floor after polishing",
  },
  {
    id: "grey-marble",
    before: "/images/white-curtain.webp",
    after: "/images/beige-doorway.webp",
    title: "Grey marble restoration",
    beforeAlt: "Marble floor before restoration in a bright room",
    afterAlt: "Restored marble floor in a bright room",
  },
  {
    id: "stone-floor",
    before: "/images/hero-corridor.webp",
    after: "/images/lobby.webp",
    title: "Stone floor polishing",
    beforeAlt: "Stone corridor before polishing",
    afterAlt: "Polished stone lobby floor",
  },
];

const getSrcSet = (src) => {
  if (!src.endsWith(".webp") || src === "/images/before.webp" || src === "/images/after.webp") return undefined;
  return `${src.slice(0, -5)}-sm.webp 720w, ${src} 1600w`;
};

function BeforeAfterCard({ comparison }) {
  const sliderRef = useRef(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updatePosition = (clientX) => {
    if (!sliderRef.current) return;
    const { left, width } = sliderRef.current.getBoundingClientRect();
    setPosition(Math.min(100, Math.max(0, ((clientX - left) / width) * 100)));
  };

  const onPointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePosition(event.clientX);
  };

  const onPointerMove = (event) => {
    if (dragging) updatePosition(event.clientX);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((value) => Math.max(0, value - 5));
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((value) => Math.min(100, value + 5));
    }
  };

  return (
    <figure data-testid={`before-after-card-${comparison.id}`} className="overflow-hidden rounded-2xl border border-white/10 bg-[#252925] shadow-[0_20px_50px_-35px_rgba(0,0,0,0.8)]">
      <div
        ref={sliderRef}
        data-testid={`before-after-slider-${comparison.id}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        className="relative aspect-[4/3] cursor-ew-resize select-none overflow-hidden"
        style={{ touchAction: "pan-y" }}
      >
        <img src={comparison.after} srcSet={getSrcSet(comparison.after)} sizes="(max-width: 1023px) 50vw, 33vw" alt={comparison.afterAlt} className="absolute inset-0 h-full w-full object-cover" draggable="false" loading="lazy" decoding="async" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img src={comparison.before} srcSet={getSrcSet(comparison.before)} sizes="(max-width: 1023px) 50vw, 33vw" alt={comparison.beforeAlt} className="comparison-before absolute inset-0 h-full w-full object-cover" draggable="false" loading="lazy" decoding="async" />
        </div>
        <span className="absolute left-2 top-2 rounded-sm bg-[#252925]/90 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-white sm:left-3 sm:top-3 sm:text-[9px]">Before</span>
        <span className="absolute right-2 top-2 rounded-sm bg-[#C8856D] px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-[#252925] sm:right-3 sm:top-3 sm:text-[9px]">After</span>
        <div className="absolute inset-y-0 w-0.5 bg-[#C8856D] shadow-[0_0_12px_rgba(0,0,0,0.5)]" style={{ left: `${position}%` }}>
          <button
            type="button"
            role="slider"
            aria-label={`Compare ${comparison.title} before and after`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            aria-valuetext={`${Math.round(position)}% before image visible`}
            onKeyDown={onKeyDown}
            data-testid={`before-after-handle-${comparison.id}`}
            className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-[#C8856D] text-[#252925] shadow-lg transition-transform duration-300 hover:scale-110 sm:h-11 sm:w-11"
          >
            <MoveHorizontal className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      </div>
      <figcaption className="px-3 py-2.5 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-300 sm:px-4 sm:py-3 sm:text-xs">
        {comparison.title}
      </figcaption>
    </figure>
  );
}

export default function BeforeAfter() {
  return (
    <section data-testid="before-after-section" className="bg-[#252925] px-4 py-16 text-[#F5F2EC] sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1680px]">
        <div className="mb-8 grid gap-4 sm:mb-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow dark>The transformation</Eyebrow>
            <h2 className="f-serif mt-4 text-3xl leading-[1.05] sm:text-4xl lg:text-5xl">
              From dull and worn to <em className="text-[#C8856D]">mirror-bright.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-xl text-xs leading-relaxed text-zinc-300 sm:text-sm">
              Drag each divider to compare the floor finish before and after polishing.
            </p>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-6">
          {COMPARISONS.map((comparison, index) => (
            <Reveal key={comparison.id} y={24} className={index === 2 ? "hidden lg:block" : ""}>
              <BeforeAfterCard comparison={comparison} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
