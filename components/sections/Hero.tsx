import Link from 'next/link'
import type { ServicePrices } from '@/lib/prices'
import { whatsappLink } from '@/lib/constants'

export default function Hero({ prices }: { prices: ServicePrices }) {
  return (
    <section className="bg-white">
      <div className="wrap grid gap-6 pt-10 pb-10 md:pt-14 md:pb-12 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-14">
        <h1 className="title text-brand-950">Websites, domains and email for businesses in Botswana</h1>
        <div>
          <p className="text-lg text-charcoal-600">
            We are the digital team of Sesigo Hive Group in Gaborone. We build your website, register your
            domain and connect card, Orange Money and Smega payments. Websites start{' '}
            {prices.website.replace(/^From/, 'from')}.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappLink('Hi SHG Designs, I would like a quote for a website.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Get a quote on WhatsApp
            </a>
            <Link href="/pricing" className="btn-line">See prices</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
