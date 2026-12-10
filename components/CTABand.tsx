import Link from 'next/link'
import { whatsappLink } from '@/lib/constants'

export default function CTABand({
  heading = 'Tell us what you need',
  body = 'Send a message on WhatsApp with a line or two about your business. We will reply with a price and what is included.',
  whatsappMessage = 'Hello SHG Designs, I would like a free quote.',
  whatsappLabel = 'Chat on WhatsApp',
  secondaryLabel = 'Use the quote form',
  secondaryHref = '/#contact',
}: {
  heading?: string
  body?: string
  whatsappMessage?: string
  whatsappLabel?: string
  secondaryLabel?: string
  secondaryHref?: string
}) {
  return (
    <section className="bg-brand-50">
      <div className="wrap section grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h2 className="heading">{heading}</h2>
          <p className="mt-3 max-w-xl text-lg text-charcoal-600">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn">
            {whatsappLabel}
          </a>
          <Link href={secondaryHref} className="btn-line">{secondaryLabel}</Link>
        </div>
      </div>
    </section>
  )
}
