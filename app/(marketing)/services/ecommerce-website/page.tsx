import type { Metadata } from 'next'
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
          name: 'Online store',
          title: 'Sell online and take payment the way Botswana pays',
          subheadline: 'An online shop with your products, prices and a checkout that accepts cards, Orange Money and Smega.',
          priceKey: 'ecommerce',
          whyChoose: [
            'You can add products, change prices and manage orders yourself.',
            'We can add WhatsApp ordering for customers who prefer to chat before they buy.',
          ],
          included: [
            'Shop design for your brand',
            'Your product catalogue, set up for you',
            'Payment integration',
            'Order and product management',
            'Checkout that works well on a phone',
          ],
          ctaLabel: 'Get a shop quote on WhatsApp',
          ctaMessage: "Hi SHG Designs, I'd like a free quote for an e-commerce website.",
          relatedLink: { label: 'Read our guide to accepting Orange Money and Smega', href: '/blog/orange-money-smega-payments' },
        }}
      />
    </>
  )
}
