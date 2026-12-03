import { Link } from "react-router-dom";
import ServiceCards from "./ServiceCards";

export default function Services() {
  return (
    <section id="services" data-testid="services-section" className="bg-[#F5F2EC] px-5 py-14 sm:px-7 sm:py-16 lg:px-8 lg:py-20">
      <div className="w-full">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85D45]">What We Offer</p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#252925] sm:text-5xl">Our Services</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#454943] sm:text-base">
            Complete stone polishing and restoration solutions for homes, offices, commercial spaces, and institutions.
          </p>
        </div>
        <ServiceCards />
        <div className="mt-8 text-center">
          <Link to="/services" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#A85D45] px-5 text-sm font-semibold text-[#A85D45] hover:bg-[#A85D45] hover:text-white">
            Explore all services and details
          </Link>
        </div>
      </div>
    </section>
  );
}
