import { ArrowUp, ArrowUpRight, Facebook, Youtube } from "lucide-react";
import { Logo } from "./Logo";
import { SocialLink, InstagramIcon, WhatsAppIcon } from "./Socialicons";
import { NAV, BUSINESS, MAPS_DIRECTIONS, MARBLE_SERVICES, CLEANING_SERVICES } from "../data/site";
import { scrollToId } from "../lib/scroll";

const FOOTER_SERVICES = [...MARBLE_SERVICES, ...CLEANING_SERVICES];

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="relative overflow-hidden bg-[#0F1110] px-4 pb-8 pt-16 text-[#F7F5F0] sm:px-6 lg:px-8 lg:pt-20">
      <div className="mx-auto max-w-[1680px]">
        <div className="mb-12 grid gap-5 rounded-3xl border border-[#B99A62]/30 bg-[linear-gradient(120deg,rgba(185,154,98,0.14),rgba(247,245,240,0.025))] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8BE8A]">Stone care, made simple</p>
            <h2 className="f-serif mt-3 text-3xl leading-tight sm:text-4xl">Ready to bring back your floor’s shine?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300">Tell us about your marble or stone floor and get a free estimate from our team.</p>
          </div>
          <a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Request a free estimate on WhatsApp" data-testid="footer-estimate-cta" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#B99A62] px-6 text-sm font-semibold text-[#171918] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#D8BE8A]">
            Get a free estimate <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-zinc-400">Marble polishing, Italian marble polishing, Kota stone and granite floor polishing, marble restoration and deep cleaning in Hyderabad.</p>
            <div className="mt-6 flex gap-3">
              <SocialLink href={BUSINESS.instagram} label="Instagram" testid="footer-instagram-link"><InstagramIcon /></SocialLink>
              <SocialLink href={`https://wa.me/${BUSINESS.whatsapp}`} label="WhatsApp" testid="footer-whatsapp-link"><WhatsAppIcon /></SocialLink>
              <span role="img" aria-label="Facebook icon; profile link not provided" title="Facebook profile link not provided" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/20 text-zinc-400"><Facebook className="h-5 w-5" /></span>
              <span role="img" aria-label="YouTube icon; profile link not provided" title="YouTube profile link not provided" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/20 text-zinc-400"><Youtube className="h-5 w-5" /></span>
            </div>
            <p className="mt-3 text-xs text-zinc-500">Follow us on Instagram or get in touch on WhatsApp.</p>
          </div>
          <nav className="lg:col-span-2" aria-label="Footer">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D8BE8A]">Explore</p>
            <ul className="mt-5 grid grid-cols-2 gap-3 text-sm lg:grid-cols-1">
              {[...NAV, { id: "areas", label: "Service Areas" }].map((n) => (
                <li key={n.id}><a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id); }} data-testid={`footer-link-${n.id}`} className="text-zinc-300 transition-colors hover:text-[#D8BE8A]">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D8BE8A]">Services</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-xs leading-snug">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" onClick={(event) => { event.preventDefault(); scrollToId("services"); }} data-testid={`footer-service-${service.id}`} className="text-zinc-300 transition-colors hover:text-[#D8BE8A]">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-sm lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D8BE8A]">Visit &amp; call</p>
            <address className="mt-5 not-italic leading-relaxed text-zinc-300">{BUSINESS.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[#D8BE8A] hover:underline" data-testid="footer-directions-link">Get directions</a>
            <a href={`tel:${BUSINESS.phoneTel}`} className="mt-4 block f-serif text-3xl hover:text-[#D8BE8A]" data-testid="footer-phone-link">{BUSINESS.phoneDisplay}</a>
          </div>
        </div>
        <p aria-hidden="true" className="f-serif mt-14 select-none whitespace-nowrap text-[18vw] leading-[0.8] tracking-[-0.04em] text-[#F7F5F0]/[0.06] lg:text-[15vw]">Ravinder</p>
        <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {BUSINESS.name}. All rights reserved.</p>
          <button onClick={() => scrollToId("home")} data-testid="footer-back-to-top" className="inline-flex items-center gap-2 self-start hover:text-[#D8BE8A]">Back to top <ArrowUp className="h-3.5 w-3.5" /></button>
        </div>
      </div>
    </footer>
  );
}
