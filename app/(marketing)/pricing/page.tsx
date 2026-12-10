import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import CTABand from '@/components/CTABand'
import JsonLd from '@/components/JsonLd'
import { SITE_URL, whatsappLink } from '@/lib/constants'
import { getServicePrices, type PriceKey } from '@/lib/prices'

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
    description: 'A focused one-page or few-page site to get a Botswana business online fast.',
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
    description: 'The most popular package: a full multi-page website plus the infrastructure to run it professionally.',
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
    description: 'Everything a growing business needs to sell and get paid online.',
    features: [
      'Everything in Business, plus:',
      'E-commerce or booking functionality',
      'Payment gateway integration (including local rails like Orange Money/Smega)',
      'Custom CMS tailored to your catalogue or services',
      'Priority launch support',
    ],
    highlight: false,
  },
]

const individualServices: { name: string; priceKey: PriceKey; href?: string }[] = [
  { name: 'Website design', priceKey: 'website', href: '/services/website-design' },
  { name: 'E-commerce website', priceKey: 'ecommerce', href: '/services/ecommerce-website' },
  { name: 'Domain registration & management', priceKey: 'domain', href: '/services/domain-registration' },
  { name: 'Business email', priceKey: 'email', href: '/services/business-email' },
  { name: 'Payment gateway integration', priceKey: 'payment', href: '/services/payment-gateway-integration' },
  { name: 'Custom CMS', priceKey: 'cms' },
  { name: 'Brand identity design (logo, colours, basics)', priceKey: 'brand', href: '/services/brand-identity-design' },
  { name: 'Ongoing hosting & maintenance', priceKey: 'hosting' },
  { name: 'Sesigo SEO (automated blog articles)', priceKey: 'seo', href: '/sesigo-seo' },
]

const faqTeaser = [
  'How long does a website take?',
  'What if I only need a domain and email?',
  'Do you offer payment plans?',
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
        eyebrow="Pricing"
        title={
          <>
            Simple, honest pricing.
            <br />
            <span className="text-gradient">No fluff, just results.</span>
          </>
        }
        description="Every package includes a real Gaborone-based team, not a template you're left to figure out alone. Pick a starting point below, or WhatsApp us your project and we'll quote it properly."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]}
      />

      <section className="section-pad bg-charcoal-950 relative overflow-hidden">
        <div className="absolute inset-0 hex-bg opacity-30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-6 mb-16">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative rounded-2xl p-8 border card-hover flex flex-col ${
                  pkg.highlight
                    ? 'bg-gradient-to-br from-amber-600/15 to-amber-900/5 border-amber-500/40 lg:scale-105 shadow-glow-amber'
                    : 'bg-charcoal-900/40 border-charcoal-700'
                }`}
              >
                {pkg.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-600 text-white text-xs font-bold rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display font-bold text-white text-2xl mb-1">{pkg.name}</h3>
                <div className="font-display text-3xl font-bold text-gradient mb-4">{pkg.price}</div>
                <p className="text-charcoal-300 text-sm leading-relaxed mb-6">{pkg.description}</p>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-charcoal-300">
                      <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(`Hi SHG Designs, I'm interested in the ${pkg.name} package.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    pkg.highlight
                      ? 'bg-amber-600 hover:bg-amber-500 text-white'
                      : 'border border-amber-600 text-amber-500 hover:bg-amber-600 hover:text-white'
                  }`}
                >
                  Chat on WhatsApp
                </a>
              </div>
            ))}
          </div>

          {/* Individual services */}
          <div className="glass-dark rounded-2xl p-8 mb-16 max-w-3xl mx-auto">
            <h3 className="font-display font-bold text-white text-xl mb-5">Individual services</h3>
            <div>
              {individualServices.map((s) => (
                <div key={s.name} className="flex items-center justify-between gap-4 py-3 border-b border-charcoal-800 last:border-0">
                  {s.href ? (
                    <Link href={s.href} className="text-charcoal-300 hover:text-amber-400 text-sm transition-colors">
                      {s.name}
                    </Link>
                  ) : (
                    <span className="text-charcoal-300 text-sm">{s.name}</span>
                  )}
                  <span className="text-amber-400 text-sm font-semibold whitespace-nowrap">{prices[s.priceKey]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ teaser */}
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-charcoal-400 text-sm mb-2">
              &ldquo;{faqTeaser.join('” · “')}&rdquo;
            </p>
            <Link href="/faq" className="text-amber-500 hover:text-amber-400 text-sm font-semibold transition-colors">
              See our full FAQ &rarr;
            </Link>
          </div>
        </div>
      </section>

      <CTABand
        heading="Not sure which package fits?"
        body="Every business is different. Tell us what you need on WhatsApp and we'll quote it properly, or book a free consultation."
        whatsappMessage="Hi SHG Designs, I'd like a free quote for a website."
      />
    </>
  )
}
