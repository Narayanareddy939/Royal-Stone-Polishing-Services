import { useState } from "react";
import { Phone, MapPin, Navigation } from "lucide-react";
import { toast } from "sonner";
import { Reveal, Eyebrow } from "./Reveal";
import { WhatsAppIcon, InstagramIcon } from "./Socialicons";
import { BUSINESS, MAPS_DIRECTIONS, MARBLE_SERVICES, CLEANING_SERVICES } from "../data/site";
import { buildInquiryMessage, openWhatsAppMessage } from "../lib/whatsapp";

const EMPTY = { name: "", phone: "", service: "", location: "", area: "", message: "" };

const validate = (f) => {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name";
  if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, ""))) e.phone = "Enter a valid 10-digit mobile number";
  if (!f.service) e.service = "Please choose a service";
  if (f.location.trim().length < 2) e.location = "Please enter your location";
  return e;
};

const Field = ({ id, label, error, required, children }) => (
  <div>
    <label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4A4843]">{label}{required && <span className="text-[#7A6136]"> *</span>}</label>
    {children}
    {error && <p role="alert" data-testid={`contact-error-${id}`} className="mt-1.5 text-xs font-medium text-[#A23B2A]">{error}</p>}
  </div>
);

const inputCls = "mt-2 block w-full rounded-2xl border border-[#171918]/15 bg-white px-4 py-3.5 text-base text-[#171918] outline-none transition-[border-color,box-shadow] placeholder:text-[#8A8680] focus:border-[#7A6136] focus:ring-2 focus:ring-[#B99A62]/30";

const InfoRow = ({ icon, label, children }) => (
  <div className="flex gap-4 border-t border-white/12 py-5">
    <span className="mt-0.5 text-[#D8BE8A]">{icon}</span>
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
    <section id="contact" data-testid="contact-section" className="bg-[#F7F5F0] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] overflow-hidden rounded-[32px] lg:grid-cols-12">
        <div className="relative bg-[#171918] p-7 text-[#F7F5F0] sm:p-10 lg:col-span-5 lg:p-14">
          <Reveal>
            <Eyebrow dark>Contact</Eyebrow>
            <h2 className="f-serif mt-5 text-4xl leading-[1.05] sm:text-5xl">Let’s Make Your Floors <em className="text-[#D8BE8A]">Shine Again.</em></h2>
            <p className="mt-5 text-sm text-zinc-300">{BUSINESS.name} · {BUSINESS.category}</p>
          </Reveal>
          <div className="mt-10">
            <InfoRow icon={<Phone className="h-5 w-5" />} label="Phone"><a href={`tel:${BUSINESS.phoneTel}`} data-testid="contact-phone-link" className="hover:text-[#D8BE8A]">{BUSINESS.phoneDisplay}</a></InfoRow>
            <InfoRow icon={<WhatsAppIcon className="h-5 w-5" />} label="WhatsApp"><a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noopener noreferrer" data-testid="contact-whatsapp-link" className="hover:text-[#D8BE8A]">+91 {BUSINESS.phoneDisplay}</a></InfoRow>
            <InfoRow icon={<MapPin className="h-5 w-5" />} label="Address">
              <address className="not-italic leading-relaxed text-zinc-200" data-testid="contact-address">{BUSINESS.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>
              <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" data-testid="contact-directions-link" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#D8BE8A] hover:underline"><Navigation className="h-4 w-4" /> Google Maps directions</a>
            </InfoRow>
            <InfoRow icon={<InstagramIcon className="h-5 w-5" />} label="Instagram"><a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" data-testid="contact-instagram-link" className="break-all hover:text-[#D8BE8A]">{BUSINESS.instagramHandle}</a></InfoRow>
          </div>
        </div>

        <form onSubmit={submit} noValidate data-testid="contact-form" className="grid gap-5 bg-[#EFECE6] p-7 sm:grid-cols-2 sm:p-10 lg:col-span-7 lg:p-14">
          <div className="sm:col-span-2">
            <h3 className="f-serif text-3xl">Request a free estimate</h3>
            <p className="mt-2 text-sm text-[#4A4843]">Fill in your details and we’ll open WhatsApp with your message ready. You just tap Send.</p>
          </div>
          <Field id="name" label="Your name" required error={errors.name}>
            <input id="name" autoComplete="name" value={f.name} onChange={set("name")} className={inputCls} placeholder="Full name" data-testid="contact-name-input" />
          </Field>
          <Field id="phone" label="Phone number" required error={errors.phone}>
            <input id="phone" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} className={inputCls} placeholder="10-digit mobile" data-testid="contact-phone-input" />
          </Field>
          <Field id="service" label="Service required" required error={errors.service}>
            <select id="service" value={f.service} onChange={set("service")} className={`${inputCls} appearance-none`} data-testid="contact-service-select">
              <option value="">Choose a service</option>
              <optgroup label="Marble & Stone">{MARBLE_SERVICES.map((s) => <option key={s.id}>{s.title}</option>)}</optgroup>
              <optgroup label="Cleaning">{CLEANING_SERVICES.map((s) => <option key={s.id}>{s.title}</option>)}</optgroup>
              <option>Not sure – need advice</option>
            </select>
          </Field>
          <Field id="location" label="Location" required error={errors.location}>
            <input id="location" value={f.location} onChange={set("location")} className={inputCls} placeholder="e.g. Gachibowli" data-testid="contact-location-input" />
          </Field>
          <Field id="area" label="Approx. floor area (sq. ft.)">
            <input id="area" inputMode="numeric" value={f.area} onChange={set("area")} className={inputCls} placeholder="e.g. 1200" data-testid="contact-area-input" />
          </Field>
          <div className="hidden sm:block" />
          <div className="sm:col-span-2">
            <Field id="message" label="Message">
              <textarea id="message" rows={4} value={f.message} onChange={set("message")} className={`${inputCls} resize-none`} placeholder="Tell us about your floor – stone type, condition, rooms…" data-testid="contact-message-input" />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <button type="submit" data-testid="contact-submit-btn" className="group inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#171918] px-8 text-sm font-semibold text-[#F7F5F0] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#7A6136] sm:w-auto">
              <WhatsAppIcon className="h-5 w-5" /> Send via WhatsApp
            </button>
            <p className="mt-3 text-xs text-[#5E5B55]">Your details are not stored on this website. They go straight into your WhatsApp chat with us.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
