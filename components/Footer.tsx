import Link from 'next/link'
import Logo from '@/components/Logo'
import { BUSINESS } from '@/lib/business'
import { DEFAULT_WHATSAPP_URL } from '@/lib/constants'

const services = [
  { label: 'Website design', href: '/services/website-design' },
  { label: 'Online stores', href: '/services/ecommerce-website' },
  { label: 'Domain registration', href: '/services/domain-registration' },
  { label: 'Business email', href: '/services/business-email' },
  { label: 'Payment integration', href: '/services/payment-gateway-integration' },
  { label: 'Logo and brand identity', href: '/services/brand-identity-design' },
  { label: 'Sesigo SEO', href: '/sesigo-seo' },
]

const pages = [
  { label: 'Our work', href: '/#work' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Opening hours', href: '/#contact' },
]

const linkClass = 'inline-block py-1.5 hover:text-brand-600 hover:underline underline-offset-4'

export default function Footer() {
  return (
    <footer className="border-t border-brand-100 bg-white text-charcoal-600">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs">
            The digital infrastructure team of Sesigo Hive Group, based in Gaborone.
          </p>
        </div>
        <div>
          <h2 className="font-bold text-brand-950 mb-2">Services</h2>
          <ul>
            {services.map((l) => (
              <li key={l.label}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-bold text-brand-950 mb-2">Company</h2>
          <ul>
            {pages.map((l) => (
              <li key={l.label}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-bold text-brand-950 mb-2">Talk to us</h2>
          <ul>
            <li><a href={BUSINESS.phoneHref} className={linkClass}>{BUSINESS.phone}</a></li>
            <li><a href={DEFAULT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>WhatsApp</a></li>
            <li><a href={`mailto:${BUSINESS.email}`} className={`${linkClass} break-all`}>{BUSINESS.email}</a></li>
            <li><a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>Find us on Google</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap pb-24 sm:pb-8 text-sm">
        © {new Date().getFullYear()} Sesigo Hive Group. {BUSINESS.city}.
      </div>
    </footer>
  )
}
