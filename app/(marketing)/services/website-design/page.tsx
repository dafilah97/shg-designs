import type { Metadata } from 'next'
import { Globe } from 'lucide-react'
import ServicePageContent from '@/components/ServicePageContent'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Website Design in Gaborone, Botswana | SHG Designs',
  description:
    'Custom website design for Botswana businesses. Fast, mobile-friendly sites built in Gaborone, from landing pages to full e-commerce. Get a free quote today.',
  alternates: { canonical: `${SITE_URL}/services/website-design` },
  openGraph: {
    title: 'Website Design in Gaborone, Botswana | SHG Designs',
    description:
      'Custom website design for Botswana businesses. Fast, mobile-friendly sites built in Gaborone, from landing pages to full e-commerce.',
    url: `${SITE_URL}/services/website-design`,
  },
}

export default function WebsiteDesignPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: 'Website Design',
          name: 'Website Design & Development',
          provider: { '@type': 'ProfessionalService', name: 'SHG Designs' },
          areaServed: ['Botswana', 'Gaborone'],
          url: `${SITE_URL}/services/website-design`,
          description:
            'Custom website design for Botswana businesses, from landing pages to full e-commerce.',
        }}
      />
      <ServicePageContent
        data={{
          eyebrow: 'Website Design',
          title: 'Website design in Gaborone that actually drives business',
          subheadline:
            'We build sites for Botswana businesses, not templates dropped in from somewhere else. Fast to launch, easy to manage, built to bring in leads.',
          icon: Globe,
          priceKey: 'website',
          whyChoose: [
            'Local team, local understanding — we know what Batswana customers expect from a business website',
            'Mobile-first design (most of your customers are finding you on a phone)',
            'Launched alongside your domain, email, and payments if you need them — one team, not four vendors',
          ],
          included: [
            'Custom design',
            'Mobile-responsive build',
            'Contact/WhatsApp lead capture',
            'Basic on-page SEO setup',
            'Launch support',
          ],
          ctaLabel: 'Get a free quote on WhatsApp',
          ctaMessage: "Hi SHG Designs, I'd like a free quote for a website.",
          relatedLink: { label: 'See our pricing', href: '/pricing' },
        }}
      />
    </>
  )
}
