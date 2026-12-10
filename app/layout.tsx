import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { BUSINESS, HOURS } from '@/lib/business'
import { SITE_URL } from '@/lib/constants'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'SHG Designs | Website Design, Domains & Payments in Gaborone, Botswana',
  description:
    'Website design, domain registration, business email, and payment setup for Botswana businesses. Based in Gaborone. Get a free quote on WhatsApp today.',
  keywords: ['web design Gaborone', 'website design Botswana', 'digital infrastructure', 'domain registration Botswana', 'business email Botswana', 'payment gateway Botswana', 'Orange Money Smega', 'Botswana', 'Gaborone'],
  authors: [{ name: 'SHG Designs' }],
  openGraph: {
    title: 'SHG Designs | Website Design, Domains & Payments in Gaborone, Botswana',
    description:
      'Website design, domain registration, business email, and payment setup for Botswana businesses. Based in Gaborone.',
    type: 'website',
    url: SITE_URL,
    siteName: 'SHG Designs',
  },
  robots: { index: true, follow: true },
  verification: { google: ['s3ZjUN-HYQmacQkS08v-Q3ta7c-_btqlfvYdkAsSvh0', 'ZznuW5I68iqaP2rGvAQLLpkgziE9l2KArqv8qwuC-GM'] },
}

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'SHG Designs',
  alternateName: 'Sesigo Hive Group',
  url: SITE_URL,
  telephone: '+267 77 338 635',
  email: 'info.sesigohive@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Gaborone',
    addressCountry: 'BW',
  },
  areaServed: ['Botswana', 'Africa'],
  priceRange: 'P1800 - P6500',
  image: `${SITE_URL}/brand/shg-mark.png`,
  logo: `${SITE_URL}/brand/shg-mark.png`,
  hasMap: BUSINESS.mapsUrl,
  openingHoursSpecification: HOURS.filter((h) => h.opens).map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.day,
    opens: h.opens,
    closes: h.closes,
  })),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <JsonLd data={businessSchema} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
