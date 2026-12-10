import type { Metadata } from 'next'
import ServicePageContent from '@/components/ServicePageContent'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Payment Gateway Integration Botswana | Accept Orange Money & Smega | SHG Designs',
  description:
    'Accept payments online the way Botswana customers actually pay — including Orange Money and Smega — with payment gateway integration by SHG Designs.',
  alternates: { canonical: `${SITE_URL}/services/payment-gateway-integration` },
  openGraph: {
    title: 'Payment Gateway Integration Botswana | Accept Orange Money & Smega | SHG Designs',
    description:
      'Accept payments online the way Botswana customers actually pay — including Orange Money and Smega.',
    url: `${SITE_URL}/services/payment-gateway-integration`,
  },
}

export default function PaymentGatewayPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: 'Payment Gateway Integration',
          name: 'Payment Gateway Integration',
          provider: { '@type': 'ProfessionalService', name: 'SHG Designs' },
          areaServed: ['Botswana', 'Gaborone'],
          url: `${SITE_URL}/services/payment-gateway-integration`,
          description:
            'Payment gateway integration for Botswana businesses, including local rails like Orange Money and Smega.',
        }}
      />
      <ServicePageContent
        data={{
          name: 'Payment integration',
          title: 'Take Orange Money, Smega and card payments online',
          subheadline: 'We connect a payment gateway to your website so customers can pay with the methods they already use.',
          priceKey: 'payment',
          whyChoose: [
            'We test the whole checkout before your customers see it.',
            'We can add payments to a website you already have, or build them into a new one.',
          ],
          included: [
            'Payment gateway setup and testing',
            'Checkout built into your website',
            'Receipts and payment confirmations',
          ],
          ctaLabel: 'Ask about payments on WhatsApp',
          ctaMessage: "Hi SHG Designs, I'd like to accept Orange Money/Smega payments on my website.",
          relatedLink: { label: 'Read our guide to accepting Orange Money and Smega', href: '/blog/orange-money-smega-payments' },
        }}
      />
    </>
  )
}
