import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function PageIntro({ title, image = "tex-carrara", crumb = title }) {
  return (
    <section className="relative isolate flex min-h-[210px] items-center overflow-hidden bg-[#D8D2C8] sm:min-h-[250px]">
      <img
        src={`/images/${image}.webp`}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[#F5F2EC]/85" />
      <div className="w-full px-5 py-10 sm:px-7 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A85D45]">Royal Stone Polishing Services</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-[#252925] sm:text-5xl lg:text-6xl">{title}</h1>
        <nav className="mt-4 flex items-center gap-2 text-sm text-[#454943]" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-[#A85D45]">Home</Link>
          <ChevronRight className="h-4 w-4 text-[#A85D45]" />
          <span aria-current="page">{crumb}</span>
        </nav>
      </div>
    </section>
  );
}
