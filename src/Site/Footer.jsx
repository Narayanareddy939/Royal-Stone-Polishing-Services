import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { BUSINESS, MAPS_DIRECTIONS, MARBLE_SERVICES, NAV } from "../data/site";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="bg-[#252925] px-5 pb-6 pt-12 text-white sm:px-7 sm:pt-14 lg:px-8">
      <div className="w-full">
        <div className="grid gap-10 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.2fr_1fr] lg:gap-8">
          <div>
            <Link to="/" aria-label={`${BUSINESS.name} home`}><Logo /></Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              Professional marble and stone polishing services in Hyderabad, Telangana.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9A08B]">Quick Links</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {NAV.map((item) => <li key={item.id}><Link to={item.path} className="transition-colors hover:text-white">{item.label}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Footer services">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9A08B]">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {MARBLE_SERVICES.map((service) => (
                <li key={service.id}><Link to={`/services/${service.id}`} className="transition-colors hover:text-white">{service.title}</Link></li>
              ))}
            </ul>
          </nav>
          <address className="not-italic">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9A08B]">Visit &amp; Call</h2>
            <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="mt-4 flex gap-2 text-sm leading-relaxed text-white/75 hover:text-white">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A08B]" />
              <span>{BUSINESS.addressLines.map((line) => <span key={line} className="block">{line}</span>)}</span>
            </a>
            <a href={`tel:${BUSINESS.phoneTel}`} className="mt-4 flex items-center gap-2 text-sm text-white/75 hover:text-white"><Phone className="h-4 w-4 text-[#D9A08B]" />{BUSINESS.phoneDisplay}</a>
            <a href={`mailto:${BUSINESS.email}`} className="mt-2 flex items-start gap-2 break-all text-sm text-white/75 hover:text-white"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A08B]" />{BUSINESS.email}</a>
          </address>
        </div>
        <div className="flex flex-col gap-3 pt-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="inline-flex items-center gap-2 hover:text-white">
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
