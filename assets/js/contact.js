const WHATSAPP_NUMBER = "5591993455018";
const PHONE_NUMBER = "+5591993455018";

export function buildWhatsAppUrl(message) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildPhoneUrl() {
  return `tel:${PHONE_NUMBER}`;
}
