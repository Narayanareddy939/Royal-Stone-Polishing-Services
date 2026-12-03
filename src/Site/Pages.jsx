import { ArrowRight, Clock3, Gem, ShieldCheck, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { BUSINESS, BENEFITS } from "../data/site";
import Contact from "./Contact";
import Gallery from "./Gallery";
import PageIntro from "./PageIntro";
import ServiceCards from "./ServiceCards";

const FEATURE_ICONS = [Users, Gem, ShieldCheck, Clock3];

export function ServicesPage() {
  return (
    <>
      <PageIntro title="Our Services" image="tex-carrara" crumb="Services" />
      <section className="bg-white px-5 py-12 sm:px-7 sm:py-16 lg:px-8 lg:py-20">
        <div className="w-full">
          <div className="mx-auto mb-9 max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85D45]">Professional Stone Care Solutions</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#252925] sm:text-5xl">Care for every surface.</h2>
            <p className="mt-4 text-sm leading-7 text-[#454943] sm:text-base">
              We offer a complete range of stone polishing and restoration services to keep your spaces elegant, durable, and long-lasting.
            </p>
          </div>
          <ServiceCards />
        </div>
      </section>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageIntro title="About Us" image="lobby-gold" crumb="About Us" />
      <section className="bg-[#F5F2EC] px-5 py-12 sm:px-7 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <img src="/images/hero-marble.jpg" alt="Architectural interior with polished marble flooring" loading="lazy" className="aspect-[4/3] w-full rounded-[22px] object-cover shadow-[0_20px_50px_-25px_rgba(37,41,37,0.35)]" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85D45]">About Royal Stone</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight text-[#252925] sm:text-5xl">Stone care, with a considered touch.</h2>
            <p className="mt-5 text-sm leading-7 text-[#454943] sm:text-base">
              {BUSINESS.name} is a marble and stone polishing service based in Hyderabad. We are committed to careful workmanship, attention to polished surfaces, and clear communication with each customer.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#454943] sm:text-base">
              From marble and granite to Kota stone, we discuss the floor’s condition and your preferred finish before recommending an approach.
            </p>
            <Link to="/contact" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#A85D45] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(168,93,69,0.2)] hover:bg-[#914B37]">
              Contact Our Team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-white px-5 py-12 sm:px-7 sm:py-16 lg:px-8">
        <div className="w-full">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85D45]">How We Work</p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#252925] sm:text-5xl">Care in every detail.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(({ title, text }, index) => {
              const Icon = FEATURE_ICONS[index];
              return (
                <article key={title} className="interactive-tilt rounded-[20px] border border-[#D8D2C8] bg-[#F5F2EC] p-5 shadow-[0_10px_28px_rgba(37,41,37,0.06)]">
                  <Icon className="h-6 w-6 text-[#A85D45]" strokeWidth={1.5} />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#252925]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#454943]">{text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export function GalleryPage() {
  return (
    <>
      <PageIntro title="Project Gallery" image="hero-corridor" crumb="Gallery" />
      <Gallery showHeading={false} />
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageIntro title="Contact Us" image="marble-chairs" crumb="Contact" />
      <div className="bg-[#F5F2EC] px-5 pb-0 pt-8 sm:px-7 lg:px-8">
        <div className="mb-6">
          <p className="text-sm text-[#454943]">Get in touch with our team for enquiries, site visits, and quotations.</p>
        </div>
      </div>
      <Contact />
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageIntro title="Page Not Found" crumb="Not found" />
      <section className="bg-[#F5F2EC] px-5 py-16 text-center">
        <p className="text-[#454943]">The page you’re looking for isn’t available.</p>
        <Link to="/" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#A85D45] px-5 text-sm font-semibold text-white hover:bg-[#914B37]">Return Home <ArrowRight className="h-4 w-4" /></Link>
      </section>
    </>
  );
}
