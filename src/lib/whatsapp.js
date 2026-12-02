export const WHATSAPP_NUMBER = "919701764928";

export const whatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export function openWhatsAppMessage(message) {
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
}

export const serviceMessage = (serviceName) => `Hello Ravinder Marble Polishing Services,

I am interested in ${serviceName}.

Please share the details and estimated pricing.

My location:

Thank you.`;

export function openWhatsApp(serviceName) {
  openWhatsAppMessage(serviceMessage(serviceName));
}

export const GENERAL_MESSAGE = `Hello Ravinder Marble Polishing Services,

I would like a free estimate for my floor.

My location:

Thank you.`;

export const REVIEW_MESSAGE = `Hello Ravinder Marble Polishing Services,

I would like to share a review of your service.

Service taken:
My review:

Thank you.`;

export const areaMessage = (area) => `Hello Ravinder Marble Polishing Services,

Do you provide marble polishing / cleaning services in ${area}, Hyderabad?

Please share the details.

Thank you.`;

export function buildInquiryMessage(f) {
  return [
    "Hello Ravinder Marble Polishing Services,",
    "",
    "I would like an estimate. My details:",
    "",
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    `Service required: ${f.service}`,
    `Location: ${f.location}`,
    f.area ? `Approx. floor area: ${f.area} sq. ft.` : null,
    f.message ? `Message: ${f.message}` : null,
    "",
    "Thank you.",
  ]
    .filter((l) => l !== null)
    .join("\n");
}
