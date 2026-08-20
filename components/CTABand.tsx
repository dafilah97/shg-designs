import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { whatsappLink } from '@/lib/constants'

export default function CTABand({
  heading = 'Ready to get started?',
  body = "Tell us what your business needs and we'll get back to you with a straight answer, no obligation.",
  whatsappMessage = 'Hello SHG Designs, I would like a free quote.',
  whatsappLabel = 'Chat on WhatsApp',
  secondaryLabel,
  secondaryHref,
}: {
  heading?: string
  body?: string
  whatsappMessage?: string
  whatsappLabel?: string
  secondaryLabel?: string
  secondaryHref?: string
}) {
  return (
    <section className="section-pad bg-charcoal-950 relative overflow-hidden">
      <div className="absolute inset-0 hex-bg opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">{heading}</h2>
        <p className="text-charcoal-300 text-lg leading-relaxed mb-8">{body}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={whatsappLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white font-semibold text-lg rounded-2xl transition-all duration-300 shadow-glow-amber hover:shadow-glow-amber-lg"
          >
            {whatsappLabel}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="flex items-center gap-2 px-8 py-4 border border-charcoal-600 hover:border-amber-600 text-charcoal-200 hover:text-amber-400 font-semibold text-lg rounded-2xl transition-all duration-300"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
