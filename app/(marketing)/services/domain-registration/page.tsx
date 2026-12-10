import type { Metadata } from 'next'
import { Server } from 'lucide-react'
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
          eyebrow: 'Domain Registration',
          title: 'Your business, your domain — done right the first time',
          subheadline:
            'Whether it’s a .co.bw or a .com, we register it, configure it, and connect it to your website and email so there’s nothing left for you to figure out.',
          icon: Server,
          priceKey: 'domain',
          whyChoose: [
            'We handle the technical setup (DNS, hosting connection) so nothing breaks later',
            'Advice on .co.bw vs .com for your specific business',
            'Bundled with website and email so everything works together from day one',
          ],
          included: [
            'Domain search & registration',
            'DNS configuration',
            'Connection to your website/email',
            'Renewal reminders',
          ],
          ctaLabel: 'Ask us about your domain on WhatsApp',
          ctaMessage: "Hi SHG Designs, I'd like help registering a domain.",
          relatedLink: { label: '.co.bw vs .com — read our full guide', href: '/blog/co-bw-vs-com' },
        }}
      />
    </>
  )
}
