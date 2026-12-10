import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'
import { createSesigoSeoAdminClient } from '@/lib/sesigo-seo-admin'

export const revalidate = 3600

async function getPost(apiKey: string, slug: string) {
  const supabase = createSesigoSeoAdminClient()
  const { data: site } = await supabase
    .from('sites')
    .select('id, name, domain, status')
    .eq('api_key', apiKey)
    .maybeSingle()
  if (!site || site.status !== 'active') return null

  const { data: post } = await supabase
    .from('generated_posts')
    .select('*')
    .eq('site_id', site.id)
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle()
  if (!post) return null

  return { site, post }
}

export async function generateMetadata({ params }: { params: { key: string; slug: string } }): Promise<Metadata> {
  const result = await getPost(params.key, params.slug)
  if (!result) return {}
  const { site, post } = result
  const url = `${SITE_URL}/sesigo-seo/p/${params.key}/${params.slug}`
  return {
    title: `${post.title} | ${site.name}`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: 'article',
      siteName: site.name,
    },
  }
}

export default async function HostedPostPage({ params }: { params: { key: string; slug: string } }) {
  const result = await getPost(params.key, params.slug)
  if (!result) notFound()
  const { site, post } = result
  const url = `${SITE_URL}/sesigo-seo/p/${params.key}/${params.slug}`

  return (
    <div className="min-h-screen bg-white">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.description,
          author: { '@type': 'Organization', name: site.name },
          publisher: { '@type': 'Organization', name: site.name },
          mainEntityOfPage: url,
          datePublished: post.published_at ?? post.created_at,
          dateModified: post.updated_at,
        }}
      />

      <header className="border-b border-brand-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/sesigo-seo" className="flex items-center gap-2">
            <Image src="/brand/shg-mark.png" alt="" width={26} height={28} />
            <span className="font-bold text-brand-800">Sesigo SEO</span>
          </Link>
          {site.domain && (
            <a
              href={site.domain.startsWith('http') ? site.domain : `https://${site.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Visit {site.name}
            </a>
          )}
        </div>
      </header>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="font-medium text-brand-700 mb-3">{post.category}</p>
        <h1 className="heading mb-4">{post.title}</h1>
        <p className="text-charcoal-600 text-lg mb-10">{post.description}</p>
        <div className="prose-blog" dangerouslySetInnerHTML={{ __html: post.content_html }} />
      </article>

      <footer className="border-t border-brand-100 py-8 text-center">
        <p className="text-charcoal-600 text-sm">
          Published by {site.name} with{' '}
          <Link href="/sesigo-seo" className="link">Sesigo SEO</Link>
        </p>
      </footer>

      {/*
        View-tracking beacon. This page is statically cached (revalidate =
        3600), so tracking can't happen inside the server component itself
        — it would only fire once per hour, not once per real visit.
        Reads the key/post id from data-* attributes (React-escaped) rather
        than interpolating them into the script body, so untrusted post
        data can never break out of the inline script.
      */}
      <script
        id="sesigo-seo-track"
        data-key={params.key}
        data-post-id={post.id}
        dangerouslySetInnerHTML={{
          __html: `(function(){try{
            var s=document.getElementById('sesigo-seo-track');
            var key=s.getAttribute('data-key');
            var postId=s.getAttribute('data-post-id');
            var vid=null;
            try{vid=localStorage.getItem('sesigo_seo_vid');}catch(e){}
            if(!vid){
              vid='v_'+Math.random().toString(36).slice(2)+Date.now().toString(36);
              try{localStorage.setItem('sesigo_seo_vid',vid);}catch(e){}
            }
            var body=JSON.stringify({key:key,post_id:postId,event_type:'view',visitor_id:vid});
            if(navigator.sendBeacon){
              navigator.sendBeacon('/api/sesigo-seo/v1/events',new Blob([body],{type:'application/json'}));
            }else{
              fetch('/api/sesigo-seo/v1/events',{method:'POST',headers:{'Content-Type':'application/json'},body:body,keepalive:true}).catch(function(){});
            }
          }catch(e){}})();`,
        }}
      />
    </div>
  )
}
