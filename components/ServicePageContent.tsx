import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import CTABand from '@/components/CTABand'
import { getServicePrices, type PriceKey } from '@/lib/prices'
import { whatsappLink } from '@/lib/constants'

export type ServicePageData = {
  name: string
  title: string
  subheadline: string
  priceKey: PriceKey
  whyChoose: string[]
  included: string[]
  ctaLabel: string
  ctaMessage: string
  relatedLink?: { label: string; href: string }
}

export default async function ServicePageContent({ data }: { data: ServicePageData }) {
  const prices = await getServicePrices()

  return (
    <>
      <PageHeader
        title={data.title}
        description={data.subheadline}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/#services' }, { label: data.name }]}
      />

      <section className="bg-white">
        <div className="wrap section grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="self-start rounded-lg bg-brand-50 p-6 sm:p-8">
            <h2 className="font-medium text-charcoal-600">{data.name}</h2>
            <p className="mt-1 text-3xl font-extrabold tracking-tight text-brand-800">{prices[data.priceKey]}</p>
            <a
              href={whatsappLink(data.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-6 w-full"
            >
              {data.ctaLabel}
            </a>
            <p className="mt-4"><Link href="/pricing" className="link">See all prices and packages</Link></p>
          </div>

          <div>
            <h2 className="heading">What you get</h2>
            <ul className="mt-5 border-t-2 border-brand-800">
              {data.included.map((item) => (
                <li key={item} className="border-b border-brand-200 py-4 text-lg text-brand-950">{item}</li>
              ))}
            </ul>

            <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-brand-950">Good to know</h2>
            <div className="mt-4 max-w-2xl space-y-4 text-lg text-charcoal-600">
              {data.whyChoose.map((item) => <p key={item}>{item}</p>)}
              {data.relatedLink && (
                <p><Link href={data.relatedLink.href} className="link">{data.relatedLink.label}</Link></p>
              )}
            </div>
          </div>
        </div>
      </section>

      <CTABand whatsappMessage={data.ctaMessage} />
    </>
  )
}
