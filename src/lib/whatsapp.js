export const WHATSAPP_NUMBER = "917730851757";

export const whatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export function openWhatsAppMessage(message) {
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
}

export const serviceMessage = (serviceName) => `Hello Royal Stone Polishing Services,

I am interested in ${serviceName}.

Please share the details and estimated pricing.

My location:

Thank you.`;

export function openWhatsApp(serviceName) {
  openWhatsAppMessage(serviceMessage(serviceName));
}

export const GENERAL_MESSAGE = `Hello Royal Stone Polishing Services,

I would like a free estimate for my floor.

My location:

Thank you.`;

export const REVIEW_MESSAGE = `Hello Royal Stone Polishing Services,

I would like to share a review of your service.

Service taken:
My review:

Thank you.`;

export const areaMessage = (area) => `Hello Royal Stone Polishing Services,

Do you provide marble and stone polishing services in ${area}, Hyderabad?

Please share the details.

Thank you.`;

export function buildInquiryMessage(f) {
  return [
    "Hello Royal Stone Polishing Services,",
    "",
    "I would like an estimate. My details:",
    "",
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    f.email ? `Email: ${f.email}` : null,
    `Service required: ${f.service}`,
    f.message ? `Message: ${f.message}` : null,
    "",
    "Thank you.",
  ]
    .filter((l) => l !== null)
    .join("\n");
}
