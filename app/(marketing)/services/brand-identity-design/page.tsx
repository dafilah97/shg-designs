import type { Metadata } from 'next'
import { Palette } from 'lucide-react'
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
          eyebrow: 'Brand Identity Design',
          title: 'A brand that looks as good as your business is',
          subheadline:
            'Logo, colours, and the basics that make your business look consistent everywhere customers find you.',
          icon: Palette,
          priceKey: 'brand',
          whyChoose: [
            'Designed to work with your new website from the start, not as an afterthought',
            'Simple, usable brand basics — not a 40-page guideline document you’ll never open',
          ],
          included: [
            'Logo design',
            'Colour palette',
            'Basic usage guide',
            'Source files',
          ],
          ctaLabel: 'Start your brand on WhatsApp',
          ctaMessage: "Hi SHG Designs, I'd like a quote for brand identity design.",
          relatedLink: { label: 'See our pricing', href: '/pricing' },
        }}
      />
    </>
  )
}
