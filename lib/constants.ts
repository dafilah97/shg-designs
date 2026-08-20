export const SITE_URL = 'https://sesigohivegroup.co.bw'
export const WHATSAPP_NUMBER = '26777338635'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const DEFAULT_WHATSAPP_URL = whatsappLink(
  'Hello SHG Designs, I would like to make a booking/request for your services.'
)
