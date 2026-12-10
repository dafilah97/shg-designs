import type { Metadata } from 'next'
import { Mail } from 'lucide-react'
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
          eyebrow: 'Business Email',
          title: 'Stop using a Gmail address for your business',
          subheadline:
            'A business email on your own domain builds trust the moment a customer sees it. We set it up properly and show you how to use it.',
          icon: Mail,
          priceKey: 'email',
          whyChoose: [
            'Full setup done for you — no technical back-and-forth',
            'Works on your phone and computer from day one',
            'Bundled with your domain and website for one clean setup',
          ],
          included: [
            'Email account setup on your domain',
            'Mobile/desktop configuration',
            'Basic training on use',
          ],
          ctaLabel: 'Get business email set up on WhatsApp',
          ctaMessage: "Hi SHG Designs, I'd like help setting up business email.",
          relatedLink: { label: 'See our pricing', href: '/pricing' },
        }}
      />
    </>
  )
}
