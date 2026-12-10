import type { Metadata } from 'next'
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
          name: 'Website design',
          title: 'Website design in Gaborone',
          subheadline: 'A website that works on a phone, loads quickly and makes it easy for customers to contact you. We design it, build it and put it live.',
          priceKey: 'website',
          whyChoose: [
            'Most of your customers will find you on a phone, so we design for the small screen first.',
            'If you also need a domain, email or online payments, the same team sets them up.',
          ],
          included: [
            'A design made for your business',
            'A layout that works on phones, tablets and computers',
            'Contact form and WhatsApp button',
            'Basic search engine setup on each page',
            'Help on launch day',
          ],
          ctaLabel: 'Get a quote on WhatsApp',
          ctaMessage: "Hi SHG Designs, I'd like a free quote for a website.",
        }}
      />
    </>
  )
}
