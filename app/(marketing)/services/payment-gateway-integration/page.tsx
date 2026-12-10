import type { Metadata } from 'next'
import { CreditCard } from 'lucide-react'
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
          eyebrow: 'Payment Gateway Integration',
          title: 'Get paid online, the way your customers actually pay',
          subheadline:
            'Card-only checkout leaves money on the table in Botswana. We integrate the payment methods your customers already trust.',
          icon: CreditCard,
          priceKey: 'payment',
          whyChoose: [
            'Experience integrating local payment rails, not just generic international gateways',
            'Secure, tested checkout flow',
            'Built into your website or store from the start, not bolted on later',
          ],
          included: [
            'Payment gateway setup and testing',
            'Checkout flow integration',
            'Receipt/confirmation setup',
          ],
          ctaLabel: 'Ask about accepting online payments on WhatsApp',
          ctaMessage: "Hi SHG Designs, I'd like to accept Orange Money/Smega payments on my website.",
          relatedLink: { label: 'How to accept Orange Money & Smega payments', href: '/blog/orange-money-smega-payments' },
        }}
      />
    </>
  )
}
