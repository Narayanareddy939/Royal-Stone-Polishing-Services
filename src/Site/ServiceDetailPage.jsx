import { ArrowRight, ChevronRight, ClipboardCheck, Layers3, Search, Sparkles } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { MARBLE_SERVICES } from "../data/site";
import PageIntro from "./PageIntro";
import ServiceCards from "./ServiceCards";

const PROCESS = [
  { title: "Site Assessment", icon: Search },
  { title: "Surface Preparation", icon: Layers3 },
  { title: "Polishing & Finishing", icon: Sparkles },
  { title: "Final Inspection", icon: ClipboardCheck },
];

export default function ServiceDetailPage() {
  const { serviceId } = useParams();
  const service = MARBLE_SERVICES.find((item) => item.id === serviceId);

  if (!service) {
    return <PageIntro title="Service not found" crumb="Not found" />;
  }

  const related = MARBLE_SERVICES.filter((item) => item.id !== service.id).slice(0, 3);

  return (
    <>
      <section className="bg-white">
        <div className="grid w-full items-center gap-8 px-5 py-9 sm:px-7 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10 lg:px-8">
          <div>
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#454943]" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-[#A85D45]">Home</Link><ChevronRight className="h-3.5 w-3.5 text-[#A85D45]" />
              <Link to="/services" className="hover:text-[#A85D45]">Services</Link><ChevronRight className="h-3.5 w-3.5 text-[#A85D45]" />
              <span aria-current="page">{service.title}</span>
            </nav>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85D45]">Stone Care · Hyderabad</p>
            <h1 className="mt-3 font-serif text-5xl font-semibold leading-tight text-[#252925] sm:text-6xl">{service.title}</h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#454943] sm:text-base">{service.desc}</p>
            <Link to="/contact" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#A85D45] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(168,93,69,0.2)] hover:bg-[#914B37]">
              Request a Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] shadow-[0_20px_50px_-25px_rgba(37,41,37,0.35)]">
            <img src={`/images/${service.heroImage}.webp`} alt={`${service.title} on natural stone flooring`} className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2EC] px-5 py-12 sm:px-7 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85D45]">About {service.title}</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#252925] sm:text-5xl">Care that starts with the stone.</h2>
            <p className="mt-5 text-sm leading-7 text-[#454943] sm:text-base">{service.detail}</p>
            <p className="mt-4 text-sm leading-7 text-[#454943]">
              Before work begins, we discuss the material, the visible wear, and the finish you prefer. The recommended steps depend on the condition of your floor.
            </p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#A85D45] hover:text-[#914B37]">
              Ask about this service <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <img src={`/images/${service.aboutImage}.webp`} alt={`${service.title} stone surface detail`} loading="lazy" className="aspect-[4/3] w-full rounded-[22px] object-cover shadow-[0_20px_50px_-25px_rgba(37,41,37,0.35)]" />
        </div>
      </section>

      <section className="bg-[#53665A] px-5 py-12 text-white sm:px-7 sm:py-16 lg:px-8">
        <div className="w-full">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E1B29F]">Our Process</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">A considered finish, step by step.</h2>
          </div>
          <ol className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map(({ title, icon: Icon }, index) => (
              <li key={title} className="relative flex flex-col items-center text-center">
                {index < PROCESS.length - 1 && <span aria-hidden="true" className="absolute left-[62%] top-8 hidden h-px w-[76%] bg-white/30 lg:block" />}
                <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#D9A08B] bg-[#A85D45] text-white">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E1B29F]">0{index + 1}</span>
                <h3 className="mt-1 font-serif text-xl">{title}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white px-5 py-12 sm:px-7 sm:py-16 lg:px-8">
        <div className="w-full">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85D45]">Surface transformation</p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-[#252925] sm:text-5xl">Before &amp; After</h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#454943]">Representative images for illustration; results vary with stone type, wear, and existing surface condition.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <figure className="relative m-0 overflow-hidden">
              <img src="/images/before.webp" alt="Illustrative marble floor before polishing" loading="lazy" className="aspect-[4/3] w-full rounded-[20px] object-cover" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-[#252925]/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">Before · illustrative</figcaption>
            </figure>
            <figure className="relative m-0 overflow-hidden">
              <img src="/images/after.webp" alt="Illustrative marble floor after polishing" loading="lazy" className="aspect-[4/3] w-full rounded-[20px] object-cover" />
              <figcaption className="absolute bottom-3 right-3 rounded-full bg-[#A85D45] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">After · illustrative</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2EC] px-5 py-12 sm:px-7 sm:py-16 lg:px-8">
        <div className="w-full">
          <div className="mb-8 flex items-end justify-between gap-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85D45]">More stone care</p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-[#252925] sm:text-5xl">Related Services</h2>
            </div>
            <Link to="/services" className="hidden min-h-11 items-center gap-2 rounded-full border border-[#A85D45] px-5 text-sm font-semibold text-[#A85D45] hover:bg-[#A85D45] hover:text-white sm:inline-flex">All Services <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ServiceCards services={related} />
        </div>
      </section>
    </>
  );
}
