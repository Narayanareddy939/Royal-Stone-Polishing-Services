const WORDS = ["Italian Marble", "Kota Stone", "Granite", "White Marble", "Mosaic", "Crystallization", "Restoration", "Diamond Polish"];

export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div data-testid="editorial-marquee" aria-hidden="true" className="overflow-hidden border-y border-[#171918]/10 bg-[#EFECE6] py-5 sm:py-8 lg:py-10">
      <div className="marquee-track flex w-max items-center">
        {row.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className={`f-serif whitespace-nowrap px-4 text-3xl italic sm:px-8 sm:text-5xl lg:px-10 lg:text-7xl ${i % 2 ? "text-outline" : "text-[#171918]"}`}>{w}</span>
            <svg viewBox="0 0 20 20" className="h-4 w-4 text-[#B99A62]"><path d="M10 0 20 10 10 20 0 10Z" fill="currentColor" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}
