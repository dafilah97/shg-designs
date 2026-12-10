import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import CTABand from '@/components/CTABand'
import JsonLd from '@/components/JsonLd'
import PlanCard from '@/components/PlanCard'
import PriceList from '@/components/PriceList'
import { SITE_URL, whatsappLink } from '@/lib/constants'
import { getServicePrices } from '@/lib/prices'

export const metadata: Metadata = {
  title: 'SHG Designs Pricing — Website Packages in Botswana | From P1,800',
  description:
    'Transparent website design pricing for Botswana businesses. Packages from P1,800, including domain, email, and payment setup. Get a free quote on WhatsApp.',
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    title: 'SHG Designs Pricing — Website Packages in Botswana | From P1,800',
    description:
      'Transparent website design pricing for Botswana businesses. Packages from P1,800, including domain, email, and payment setup.',
    url: `${SITE_URL}/pricing`,
  },
}

const packages = [
  {
    name: 'Starter',
    price: 'From P1,800',
    description: 'A small site to get your business online quickly.',
    features: [
      'Custom-designed landing site (up to 5 sections)',
      'Mobile-responsive design',
      'Contact/WhatsApp lead capture',
      '1 round of revisions',
      'Launch support',
    ],
    highlight: false,
  },
  {
    name: 'Business',
    price: 'From P3,500',
    description: 'A full website with your own domain and email.',
    features: [
      'Multi-page website (Home, About, Services, Contact, and more)',
      'Custom domain registration (.co.bw or .com)',
      'Business email on your own domain',
      'Basic CMS so you can update content yourself',
      'Mobile-responsive, SEO-ready structure',
      '2 rounds of revisions',
    ],
    highlight: true,
  },
  {
    name: 'Full Digital Infrastructure',
    price: 'From P6,500',
    description: 'A website that sells and takes payment online.',
    features: [
      'Everything in Business',
      'E-commerce or booking functionality',
      'Payment gateway integration (including Orange Money and Smega)',
      'Custom CMS tailored to your catalogue or services',
      'Priority launch support',
    ],
    highlight: false,
  },
]

export default async function PricingPage() {
  const prices = await getServicePrices()
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'OfferCatalog',
          name: 'SHG Designs Website Packages',
          url: `${SITE_URL}/pricing`,
          itemListElement: packages.map((pkg, i) => ({
            '@type': 'Offer',
            position: i + 1,
            name: pkg.name,
            description: pkg.description,
            priceCurrency: 'BWP',
            price: pkg.price.replace(/[^0-9]/g, ''),
          })),
        }}
      />

      <PageHeader
        title="Prices"
        description="Pick a package or only the services you need. These are starting prices in pula. Tell us about your project and we will send an exact quote."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]}
      />

      <section className="bg-white">
        <div className="wrap pt-16 md:pt-24">
          <h2 className="heading">Website packages</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {packages.map((pkg) => (
              <PlanCard
                key={pkg.name}
                plan={{
                  ...pkg,
                  cta: {
                    label: 'Ask on WhatsApp',
                    href: whatsappLink(`Hi SHG Designs, I'm interested in the ${pkg.name} package.`),
                    external: true,
                  },
                }}
              />
            ))}
          </div>
        </div>

        <div className="wrap section">
          <h2 className="heading mb-8">Single services</h2>
          <PriceList prices={prices} />
          <p className="mt-8 text-lg text-charcoal-600">
            Wondering how long it takes or whether you can pay in parts?{' '}
            <Link href="/faq" className="link">Read the common questions</Link>.
          </p>
        </div>
      </section>

      <CTABand
        heading="Not sure which one you need?"
        body="Tell us what your business does and what you want the website to do. We will suggest the smallest package that covers it."
        whatsappMessage="Hi SHG Designs, I'd like a free quote for a website."
      />
    </>
  )
}
