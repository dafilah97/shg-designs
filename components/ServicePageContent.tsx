import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import CTABand from '@/components/CTABand'
import { getServicePrices, type PriceKey } from '@/lib/prices'

export type ServicePageData = {
  eyebrow: string
  title: string
  subheadline: string
  icon: LucideIcon
  priceKey: PriceKey
  whyChoose: string[]
  included: string[]
  ctaLabel: string
  ctaMessage: string
  relatedLink?: { label: string; href: string }
}

export default async function ServicePageContent({ data }: { data: ServicePageData }) {
  const Icon = data.icon
  const prices = await getServicePrices()
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={data.title}
        description={data.subheadline}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: data.eyebrow }]}
      />

      <section className="section-pad bg-charcoal-950 relative overflow-hidden">
        <div className="absolute inset-0 hex-bg opacity-30" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-14">
            <div className="w-16 h-16 rounded-2xl glass-amber flex items-center justify-center">
              <Icon className="w-8 h-8 text-amber-500" />
            </div>
            <div className="font-display text-3xl font-bold text-gradient mt-5">{prices[data.priceKey]}</div>
            <Link href="/pricing" className="text-charcoal-400 hover:text-amber-400 text-sm mt-2 transition-colors">
              Compare all prices
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Why choose us */}
            <div className="glass-dark rounded-2xl p-8">
              <h2 className="font-display font-bold text-white text-xl mb-6">Why businesses choose us</h2>
              <ul className="space-y-4">
                {data.whyChoose.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-charcoal-300 text-sm leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* What's included */}
            <div className="bg-gradient-to-br from-amber-600/10 to-amber-900/5 border border-amber-600/20 rounded-2xl p-8">
              <h2 className="font-display font-bold text-white text-xl mb-6">What&rsquo;s included</h2>
              <ul className="space-y-4">
                {data.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-charcoal-300 text-sm leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {data.relatedLink && (
            <div className="text-center mt-12">
              <Link
                href={data.relatedLink.href}
                className="inline-flex items-center gap-1.5 text-amber-500 hover:text-amber-400 text-sm font-semibold transition-colors"
              >
                {data.relatedLink.label}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <CTABand whatsappMessage={data.ctaMessage} whatsappLabel={data.ctaLabel} />
    </>
  )
}
