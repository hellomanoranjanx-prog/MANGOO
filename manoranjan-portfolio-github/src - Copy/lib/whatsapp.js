import { WHATSAPP_NUMBER } from '../config'

// Builds a wa.me link with a URL-encoded, pre-filled message.
// The visitor still presses Send in WhatsApp themselves.
export function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

// Personalised enquiry message for one service: name, displayed price, and a consultation request.
export function serviceMessage(service) {
  return `Hi! I visited your website and I'm interested in ${service.title} starting at ${service.price}. ${service.intro} I'd like to discuss my project. Could you share more details?`
}
