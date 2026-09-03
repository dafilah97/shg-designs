import { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog'
import { SITE_URL } from '@/lib/constants'
import { createClient } from '@/lib/supabase-public'
import { createSesigoSeoAdminClient } from '@/lib/sesigo-seo-admin'

const services = [
  'website-design',
  'ecommerce-website',
  'domain-registration',
  'business-email',
  'payment-gateway-integration',
  'brand-identity-design',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const supabase = createClient()
  const { data: dbPosts } = await supabase
    .from('blog_posts')
    .select('slug, updated_at')
    .eq('status', 'published')

  // Sesigo SEO customer posts — cross-tenant, so this needs the
  // service-role client (RLS on `sites` is owner-only, no public read).
  // Wrapped defensively: missing env vars at build time shouldn't fail
  // the whole sitemap.
  let sesigoPostUrls: MetadataRoute.Sitemap = []
  try {
    const admin = createSesigoSeoAdminClient()
    const { data: sesigoPosts } = await admin
      .from('generated_posts')
      .select('slug, updated_at, sites!inner(api_key, status)')
      .eq('status', 'published')
      .eq('sites.status', 'active')
      .limit(5000)
    sesigoPostUrls = (sesigoPosts ?? []).map((p: any) => ({
      url: `${SITE_URL}/sesigo-seo/p/${p.sites.api_key}/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    }))
  } catch {
    // Missing env vars or DB unreachable — ship the rest of the sitemap.
  }

  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/pricing`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/sesigo-seo`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...services.map((slug) => ({
      url: `${SITE_URL}/services/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...(dbPosts ?? []).map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updated_at),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...sesigoPostUrls,
    { url: `${SITE_URL}/#services`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/#portfolio`, lastModified: now, changeFrequency: 'weekly', priority: 0.5 },
    { url: `${SITE_URL}/#about`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
  ]
}
