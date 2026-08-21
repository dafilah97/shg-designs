import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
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
        eyebrow="Blog"
        title="Guides for Botswana businesses going digital"
        description="Straight answers on pricing, payments, and domains, no fluff."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />

      <section className="section-pad bg-charcoal-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {allPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block glass-dark rounded-2xl p-7 card-hover"
            >
              <span className="inline-block text-amber-500 text-xs font-semibold tracking-widest uppercase mb-3">
                {post.category}
              </span>
              <h2 className="font-display font-bold text-white text-xl md:text-2xl mb-3 group-hover:text-amber-400 transition-colors">
                {post.title}
              </h2>
              <p className="text-charcoal-300 text-sm leading-relaxed mb-4">{post.description}</p>
              <span className="inline-flex items-center gap-1.5 text-amber-500 text-sm font-semibold">
                Read the guide
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
