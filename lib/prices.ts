// Public-facing service prices.
//
// Domain, email, payment and CMS prices are edited in /admin/content
// ("Service Pricing") and read from site_content here. The rest match the
// packages and add-ons on /pricing.

export type ServicePrices = {
  website: string
  ecommerce: string
  domain: string
  email: string
  payment: string
  cms: string
  brand: string
  hosting: string
  seo: string
}

export type PriceKey = keyof ServicePrices

// Used if the database can't be reached or a price is left blank.
const DEFAULTS: ServicePrices = {
  website: 'From P1,800',
  ecommerce: 'From P6,500',
  domain: 'P170/year',
  email: 'P70/mailbox/month',
  payment: 'P2,700 once-off',
  cms: 'From P3,700',
  brand: 'From P900',
  hosting: 'From P150/month',
  seo: 'From P350/month',
}

// 'BWP 170 / year' -> 'P170/year'
function format(value: string) {
  return value.trim().replace(/^BWP\s*/i, 'P').replace(/\s*\/\s*/g, '/')
}

export async function getServicePrices(): Promise<ServicePrices> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/site_content?select=key,value&key=like.price_*`,
      {
        headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! },
        next: { revalidate: 300 },
      }
    )
    if (!res.ok) throw new Error(`site_content responded ${res.status}`)

    const rows: { key: string; value: string | null }[] = await res.json()
    const saved = (key: string) => format(rows.find((r) => r.key === key)?.value ?? '')
    const cms = saved('price_cms')

    return {
      ...DEFAULTS,
      domain: saved('price_domain') || DEFAULTS.domain,
      email: saved('price_email') || DEFAULTS.email,
      payment: saved('price_payment') || DEFAULTS.payment,
      cms: cms ? `From ${cms}` : DEFAULTS.cms,
    }
  } catch (err) {
    console.error('Could not load service prices, using defaults:', err)
    return DEFAULTS
  }
}
