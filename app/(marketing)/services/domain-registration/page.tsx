import type { Metadata } from 'next'
import ServicePageContent from '@/components/ServicePageContent'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Domain Registration Botswana (.co.bw & .com) | SHG Designs',
  description:
    'Register your .co.bw or .com domain the easy way — we handle setup, DNS, and connect it straight to your new website and email.',
  alternates: { canonical: `${SITE_URL}/services/domain-registration` },
  openGraph: {
    title: 'Domain Registration Botswana (.co.bw & .com) | SHG Designs',
    description:
      'Register your .co.bw or .com domain the easy way — we handle setup, DNS, and connect it straight to your new website and email.',
    url: `${SITE_URL}/services/domain-registration`,
  },
}

export default function DomainRegistrationPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: 'Domain Registration',
          name: 'Domain Registration',
          provider: { '@type': 'ProfessionalService', name: 'SHG Designs' },
          areaServed: ['Botswana', 'Gaborone'],
          url: `${SITE_URL}/services/domain-registration`,
          description: 'Domain registration and setup for .co.bw and .com domains for Botswana businesses.',
        }}
      />
      <ServicePageContent
        data={{
          name: 'Domain registration',
          title: 'Register your .co.bw or .com domain',
          subheadline: 'We register the name, set it up and connect it to your website and email.',
          priceKey: 'domain',
          whyChoose: [
            'Not sure whether to choose .co.bw or .com? Tell us who your customers are and we will advise.',
            'We remind you before the name is due for renewal.',
          ],
          included: [
            'Name search and registration',
            'DNS setup',
            'Connection to your website and email',
            'Renewal reminders',
          ],
          ctaLabel: 'Ask about a domain on WhatsApp',
          ctaMessage: "Hi SHG Designs, I'd like help registering a domain.",
          relatedLink: { label: 'Read our guide to .co.bw and .com', href: '/blog/co-bw-vs-com' },
        }}
      />
    </>
  )
}
