export const WHATSAPP_NUMBER = "542494621182";
export const CONTACT_EMAIL = "nodvanta@gmail.com";

/** Arma un link de WhatsApp con el mensaje ya redactado. */
export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
