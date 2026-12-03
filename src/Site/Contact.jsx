import { useState } from "react";
import { Phone, MapPin, Navigation, Mail } from "lucide-react";
import { toast } from "sonner";
import { Reveal, Eyebrow } from "./Reveal";
import { WhatsAppIcon } from "./Socialicons";
import { BUSINESS, MAPS_DIRECTIONS, MARBLE_SERVICES } from "../data/site";
import { buildInquiryMessage, openWhatsAppMessage } from "../lib/whatsapp";

const EMPTY = { name: "", phone: "", email: "", service: "", message: "" };

const validate = (f) => {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name";
  if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, ""))) e.phone = "Enter a valid 10-digit mobile number";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email address";
  if (!f.service) e.service = "Please choose a service";
  return e;
};

const Field = ({ id, label, error, required, children }) => (
  <div>
    <label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.16em] text-[#454943]">{label}{required && <span className="text-[#A85D45]"> *</span>}</label>
    {children}
    {error && <p role="alert" data-testid={`contact-error-${id}`} className="mt-1.5 text-xs font-medium text-[#A23B2A]">{error}</p>}
  </div>
);

const inputCls = "mt-2 block w-full rounded-2xl border border-[#252925]/15 bg-white px-4 py-3.5 text-base text-[#252925] outline-none transition-[border-color,box-shadow] placeholder:text-[#8A8680] focus:border-[#A85D45] focus:ring-2 focus:ring-[#A85D45]/30";

const InfoRow = ({ icon, label, children }) => (
  <div className="flex gap-4 border-t border-white/12 py-5">
    <span className="mt-0.5 text-[#C8856D]">{icon}</span>
    <div><p className="text-xs uppercase tracking-[0.2em] text-zinc-400">{label}</p><div className="mt-1 text-base">{children}</div></div>
  </div>
);

export default function Contact() {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    openWhatsAppMessage(buildInquiryMessage(f));
    toast("WhatsApp is opening", { description: "Your details are filled in. Please tap Send in WhatsApp to share them with us." });
  };

  return (
    <section id="contact" data-testid="contact-section" className="bg-[#F5F2EC] px-5 py-12 sm:px-7 sm:py-16 lg:px-8 lg:py-20">
      <div className="grid w-full overflow-hidden rounded-[24px] border border-[#D8D2C8] bg-white shadow-[0_18px_48px_-20px_rgba(37,41,37,0.24)] lg:grid-cols-12">
        <div className="relative bg-[#252925] p-6 text-[#F5F2EC] sm:p-9 lg:col-span-5 lg:p-10">
          <Reveal>
            <Eyebrow dark>Contact</Eyebrow>
            <h2 className="f-serif mt-5 text-4xl leading-[1.05] sm:text-5xl">Get in Touch</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-300">Tell us about your stone surface. We’ll be happy to discuss the right service for your space.</p>
            <p className="mt-5 text-sm text-zinc-300">{BUSINESS.name} · {BUSINESS.category}</p>
          </Reveal>
          <div className="mt-10">
            <InfoRow icon={<Phone className="h-5 w-5" />} label="Phone"><a href={`tel:${BUSINESS.phoneTel}`} data-testid="contact-phone-link" className="hover:text-[#C8856D]">{BUSINESS.phoneDisplay}</a></InfoRow>
            <InfoRow icon={<WhatsAppIcon className="h-5 w-5" />} label="WhatsApp"><a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noopener noreferrer" data-testid="contact-whatsapp-link" className="hover:text-[#C8856D]">+91 {BUSINESS.phoneDisplay}</a></InfoRow>
            <InfoRow icon={<MapPin className="h-5 w-5" />} label="Address">
              <address className="not-italic leading-relaxed text-zinc-200" data-testid="contact-address">{BUSINESS.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>
              <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" data-testid="contact-directions-link" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#C8856D] hover:underline"><Navigation className="h-4 w-4" /> Google Maps directions</a>
            </InfoRow>
            <InfoRow icon={<Mail className="h-5 w-5" />} label="Email"><a href={`mailto:${BUSINESS.email}`} data-testid="contact-email-link" className="break-all hover:text-[#C8856D]">{BUSINESS.email}</a></InfoRow>
          </div>
        </div>

        <form onSubmit={submit} noValidate data-testid="contact-form" className="grid gap-4 bg-white p-6 sm:grid-cols-2 sm:p-9 lg:col-span-7 lg:p-10">
          <div className="sm:col-span-2">
            <h3 className="f-serif text-3xl">Send an Enquiry</h3>
            <p className="mt-2 text-sm text-[#454943]">Share a few details and we’ll open WhatsApp with your message ready to send.</p>
          </div>
          <Field id="name" label="Your name" required error={errors.name}>
            <input id="name" autoComplete="name" value={f.name} onChange={set("name")} className={inputCls} placeholder="Full name" data-testid="contact-name-input" />
          </Field>
          <Field id="phone" label="Phone number" required error={errors.phone}>
            <input id="phone" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} className={inputCls} placeholder="10-digit mobile" data-testid="contact-phone-input" />
          </Field>
          <Field id="email" label="Email (optional)" error={errors.email}>
            <input id="email" type="email" autoComplete="email" value={f.email} onChange={set("email")} className={inputCls} placeholder="name@example.com" data-testid="contact-email-input" />
          </Field>
          <Field id="service" label="Service required" required error={errors.service}>
            <select id="service" value={f.service} onChange={set("service")} className={`${inputCls} appearance-none`} data-testid="contact-service-select">
              <option value="">Choose a service</option>
              {MARBLE_SERVICES.map((s) => <option key={s.id}>{s.title}</option>)}
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field id="message" label="Message">
              <textarea id="message" rows={4} value={f.message} onChange={set("message")} className={`${inputCls} resize-none`} placeholder="Tell us about your floor – stone type, condition, rooms…" data-testid="contact-message-input" />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <button type="submit" data-testid="contact-submit-btn" className="group inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#A85D45] px-8 text-sm font-semibold text-white transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#914B37] sm:w-auto">
              <WhatsAppIcon className="h-5 w-5" /> Send Message
            </button>
            <p className="mt-3 text-xs text-[#454943]">Your details are not stored on this website. We’ll open WhatsApp so you can send your enquiry directly.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
