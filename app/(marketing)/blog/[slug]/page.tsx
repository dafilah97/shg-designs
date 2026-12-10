import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BlogPostLayout from '@/components/BlogPostLayout'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'
import { createClient } from '@/lib/supabase-public'
import type { BlogPost } from '@/lib/types'

export const revalidate = 3600

async function getPost(slug: string): Promise<BlogPost | null> {
  const supabase = createClient()
  const { data } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle()
  return data
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug)
  if (!post) return {}

  const url = `${SITE_URL}/blog/${post.slug}`
  return {
    title: `${post.title} | SHG Designs`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: 'article',
    },
  }
}

export default async function DynamicBlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  if (!post) notFound()

  const url = `${SITE_URL}/blog/${post.slug}`

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.description,
          author: { '@type': 'Organization', name: 'SHG Designs' },
          publisher: { '@type': 'Organization', name: 'SHG Designs' },
          mainEntityOfPage: url,
          datePublished: post.published_at ?? post.created_at,
          dateModified: post.updated_at,
        }}
      />
      <BlogPostLayout
        category={post.category}
        title={post.title}
        intro={post.description}
        ctaMessage={`Hi SHG Designs, I read "${post.title}" and would like a quote.`}
      >
        <div className="prose-blog" dangerouslySetInnerHTML={{ __html: post.content_html }} />
      </BlogPostLayout>
    </>
  )
}
