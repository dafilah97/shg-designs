import type { PriceKey } from '@/lib/prices'

// Descriptions follow the services listed on the Google Business Profile.
export const SERVICES: { name: string; text: string; priceKey: PriceKey; href?: string }[] = [
  { name: 'Website design', text: 'Mobile-friendly websites for businesses, from one page to many.', priceKey: 'website', href: '/services/website-design' },
  { name: 'Online store', text: 'A proper shop with WhatsApp ordering and online payments.', priceKey: 'ecommerce', href: '/services/ecommerce-website' },
  { name: 'Domain registration', text: 'Your own .co.bw or .com name, registered and managed for you.', priceKey: 'domain', href: '/services/domain-registration' },
  { name: 'Business email', text: 'An address like info@yourbusiness.co.bw instead of a free Gmail one.', priceKey: 'email', href: '/services/business-email' },
  { name: 'Payment integration', text: 'Take card, Orange Money and Smega payments on your website.', priceKey: 'payment', href: '/services/payment-gateway-integration' },
  { name: 'Custom CMS', text: 'Update your own website without needing a developer.', priceKey: 'cms' },
  { name: 'Logo and brand identity', text: 'Logos and brand design for new and growing businesses.', priceKey: 'brand', href: '/services/brand-identity-design' },
  { name: 'Hosting and maintenance', text: 'Updates, backups and support after your site is live.', priceKey: 'hosting' },
  { name: 'Sesigo SEO', text: 'Regular search-friendly articles published to your website.', priceKey: 'seo', href: '/sesigo-seo' },
]
