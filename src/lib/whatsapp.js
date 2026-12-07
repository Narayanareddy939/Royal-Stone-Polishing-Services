import { BUSINESS } from "../data/site";

export const whatsappUrl = (message) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;

export function openWhatsAppMessage(message) {
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
}

export const serviceMessage = (serviceName) =>
  [
    `Hello ${BUSINESS.name},`,
    "",
    `I am interested in ${serviceName} in Hyderabad.`,
    "Please share details and let me know when a floor inspection can be arranged.",
    "",
    "My location in Hyderabad:",
    "",
    "Thank you.",
  ].join("\n");

export function openWhatsApp(serviceName) {
  openWhatsAppMessage(serviceMessage(serviceName));
}

export const GENERAL_MESSAGE = [
  `Hello ${BUSINESS.name},`,
  "",
  "I would like to request an estimate for stone / marble polishing in Hyderabad.",
  "",
  "Stone type:",
  "Approximate area (sq. ft.):",
  "My location:",
  "",
  "Thank you.",
].join("\n");

export function buildMatcherMessage({ stone, condition, treatment }) {
  return [
    `Hello ${BUSINESS.name},`,
    "",
    "I used the Stone Matcher on your website and would like to request an inspection and estimate:",
    "",
    `Selected stone: ${stone}`,
    `Floor condition: ${condition}`,
    `Suggested treatment: ${treatment}`,
    "",
    "My location in Hyderabad:",
    "",
    "Thank you.",
  ].join("\n");
}

export function buildInquiryMessage(f) {
  return [
    `Hello ${BUSINESS.name},`,
    "",
    "I would like an inspection and estimate. My details:",
    "",
    `Name: ${f.name.trim()}`,
    f.phone && f.phone.trim() ? `Phone: ${f.phone.trim()}` : null,
    f.email && f.email.trim() ? `Email: ${f.email.trim()}` : null,
    `Location: ${f.location ? f.location.trim() : ""}`,
    f.service ? `Service required: ${f.service}` : null,
    f.areaSqft && String(f.areaSqft).trim() ? `Approximate area: ${String(f.areaSqft).trim()} sq. ft.` : null,
    f.message && f.message.trim() ? `Message: ${f.message.trim()}` : null,
    "",
    "Thank you.",
  ]
    .filter((line) => line !== null)
    .join("\n");
}
