import type { Metadata } from 'next'
import ServicePageContent from '@/components/ServicePageContent'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Brand Identity & Logo Design Gaborone | SHG Designs',
  description:
    'Logo and brand identity design for Botswana businesses, built to work everywhere — your website, social media, and print.',
  alternates: { canonical: `${SITE_URL}/services/brand-identity-design` },
  openGraph: {
    title: 'Brand Identity & Logo Design Gaborone | SHG Designs',
    description:
      'Logo and brand identity design for Botswana businesses, built to work everywhere — your website, social media, and print.',
    url: `${SITE_URL}/services/brand-identity-design`,
  },
}

export default function BrandIdentityPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: 'Brand Identity Design',
          name: 'Brand Identity Design',
          provider: { '@type': 'ProfessionalService', name: 'SHG Designs' },
          areaServed: ['Botswana', 'Gaborone'],
          url: `${SITE_URL}/services/brand-identity-design`,
          description: 'Logo and brand identity design for Botswana businesses.',
        }}
      />
      <ServicePageContent
        data={{
          name: 'Logo and brand identity',
          title: 'Logo and brand design',
          subheadline: 'A logo, a set of colours and simple rules for using them on your website, social media and print.',
          priceKey: 'brand',
          whyChoose: [
            'We keep the guide short, so you and your printer will actually use it.',
            'If we are building your website too, we design both together.',
          ],
          included: [
            'Logo design',
            'Colour palette',
            'Short usage guide',
            'Source files',
          ],
          ctaLabel: 'Ask about a logo on WhatsApp',
          ctaMessage: "Hi SHG Designs, I'd like a quote for brand identity design.",
        }}
      />
    </>
  )
}
