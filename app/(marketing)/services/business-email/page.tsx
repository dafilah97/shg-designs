import type { Metadata } from 'next'
import ServicePageContent from '@/components/ServicePageContent'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Business Email Setup Botswana | Your Own Domain | SHG Designs',
  description:
    'Look professional with email on your own domain (you@yourbusiness.co.bw). Fast setup, done for you by SHG Designs in Gaborone.',
  alternates: { canonical: `${SITE_URL}/services/business-email` },
  openGraph: {
    title: 'Business Email Setup Botswana | Your Own Domain | SHG Designs',
    description:
      'Look professional with email on your own domain (you@yourbusiness.co.bw). Fast setup, done for you by SHG Designs in Gaborone.',
    url: `${SITE_URL}/services/business-email`,
  },
}

export default function BusinessEmailPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: 'Business Email Setup',
          name: 'Business Email Provisioning',
          provider: { '@type': 'ProfessionalService', name: 'SHG Designs' },
          areaServed: ['Botswana', 'Gaborone'],
          url: `${SITE_URL}/services/business-email`,
          description: 'Business email setup on your own domain for Botswana businesses.',
        }}
      />
      <ServicePageContent
        data={{
          name: 'Business email',
          title: 'Email on your own domain',
          subheadline: 'Send from info@yourbusiness.co.bw instead of a free Gmail address. We set it up and show you how to use it.',
          priceKey: 'email',
          whyChoose: [
            'It works on your phone and your computer from the first day.',
            'You need a domain first. If you do not have one, we can register it for you.',
          ],
          included: [
            'Mailboxes on your own domain',
            'Setup on your phone and computer',
            'A short walkthrough so you know how it works',
          ],
          ctaLabel: 'Set up email on WhatsApp',
          ctaMessage: "Hi SHG Designs, I'd like help setting up business email.",
        }}
      />
    </>
  )
}
