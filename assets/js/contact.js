const WHATSAPP_NUMBER = "5591993455018";
const PHONE_NUMBER = "+5591993455018";

export function composeHomeMessage(model, problem) {
  const device = model.trim() || "___";
  const fault = problem.trim() || "___";
  return `Olá! Vim pelo site da TechCell. Modelo: ${device}. Problema: ${fault}. Posso mandar uma foto.`;
}

export function composeGlassMessage(model) {
  const device = model.trim() || "___";
  return `Olá! Vim pelo site da TechCell. Meu vidro trincou, mas a tela funciona. Modelo: ${device}. Posso mandar uma foto?`;
}

export function buildWhatsAppUrl(message) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildPhoneUrl() {
  return `tel:${PHONE_NUMBER}`;
}
