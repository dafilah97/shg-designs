import type { Metadata } from 'next'
import { ShoppingCart } from 'lucide-react'
import ServicePageContent from '@/components/ServicePageContent'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'E-commerce Website Design Botswana | Sell Online | SHG Designs',
  description:
    'Launch an online store built for Botswana shoppers, with local payment options like Orange Money and Smega. Get a free e-commerce quote today.',
  alternates: { canonical: `${SITE_URL}/services/ecommerce-website` },
  openGraph: {
    title: 'E-commerce Website Design Botswana | Sell Online | SHG Designs',
    description:
      'Launch an online store built for Botswana shoppers, with local payment options like Orange Money and Smega.',
    url: `${SITE_URL}/services/ecommerce-website`,
  },
}

export default function EcommerceWebsitePage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: 'E-commerce Website Development',
          name: 'E-commerce Website Development',
          provider: { '@type': 'ProfessionalService', name: 'SHG Designs' },
          areaServed: ['Botswana', 'Gaborone'],
          url: `${SITE_URL}/services/ecommerce-website`,
          description:
            'E-commerce website design for Botswana shoppers, with local payment options like Orange Money and Smega.',
        }}
      />
      <ServicePageContent
        data={{
          eyebrow: 'E-commerce Websites',
          title: 'Sell online, built for how Botswana actually pays',
          subheadline:
            'An e-commerce site is only as good as its checkout. We build stores that support the payment methods your customers already use.',
          icon: ShoppingCart,
          priceKey: 'ecommerce',
          whyChoose: [
            'Payment gateway integration built for the local market, not just generic card checkout',
            'Product/catalogue CMS you can manage yourself',
            'Reliable hosting (99.9% uptime) so your store doesn’t go down during a sale',
          ],
          included: [
            'Custom storefront design',
            'Product catalogue setup',
            'Payment gateway integration',
            'Order/CMS management',
            'Mobile checkout optimisation',
          ],
          ctaLabel: 'Get a free e-commerce quote on WhatsApp',
          ctaMessage: "Hi SHG Designs, I'd like a free quote for an e-commerce website.",
          relatedLink: { label: 'How to accept Orange Money & Smega payments', href: '/blog/orange-money-smega-payments' },
        }}
      />
    </>
  )
}
