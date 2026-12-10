import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import { blogPosts } from '@/lib/blog'
import { SITE_URL } from '@/lib/constants'
import { createClient } from '@/lib/supabase-public'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Blog — Website, Domain & Payment Guides for Botswana Businesses | SHG Designs',
  description:
    'Practical guides on website pricing, domains, and online payments for Botswana businesses, from the SHG Designs team in Gaborone.',
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: 'Blog — Website, Domain & Payment Guides for Botswana Businesses | SHG Designs',
    description:
      'Practical guides on website pricing, domains, and online payments for Botswana businesses, from the SHG Designs team in Gaborone.',
    url: `${SITE_URL}/blog`,
  },
}

async function getDbPosts() {
  const supabase = createClient()
  const { data } = await supabase
    .from('blog_posts')
    .select('slug, title, description, category, published_at')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
  return data ?? []
}

export default async function BlogIndexPage() {
  const dbPosts = await getDbPosts()
  const allPosts = [
    ...dbPosts.map((p) => ({ slug: p.slug, title: p.title, description: p.description, category: p.category })),
    ...blogPosts,
  ]

  return (
    <>
      <PageHeader
        title="Guides for Botswana businesses"
        description="Website prices, domains and online payments, explained."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />

      <section className="bg-white">
        <div className="wrap section">
          <ul className="border-t-2 border-brand-800">
            {allPosts.map((post) => (
              <li key={post.slug} className="grid gap-2 border-b border-brand-200 py-7 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
                <h2 className="text-2xl font-bold leading-tight tracking-tight">
                  <Link href={`/blog/${post.slug}`} className="underline decoration-brand-300 decoration-2 underline-offset-4 hover:decoration-brand-700">
                    {post.title}
                  </Link>
                </h2>
                <div>
                  <p className="text-charcoal-600">{post.description}</p>
                  <p className="mt-2 text-sm font-medium text-brand-700">{post.category}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
