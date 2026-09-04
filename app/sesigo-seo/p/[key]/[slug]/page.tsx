import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ExternalLink, Hexagon } from 'lucide-react'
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
    <div className="min-h-screen bg-charcoal-950">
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

      <header className="border-b border-charcoal-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/sesigo-seo" className="flex items-center gap-2">
            <Hexagon className="w-6 h-6 text-amber-500 fill-amber-600/20" strokeWidth={1.5} />
            <span className="font-display font-bold text-white text-sm">SESIGO <span className="text-gradient">SEO</span></span>
          </Link>
          {site.domain && (
            <a
              href={site.domain.startsWith('http') ? site.domain : `https://${site.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-charcoal-400 hover:text-white text-sm transition-colors"
            >
              Visit {site.name} <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </header>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-amber-500 text-xs font-semibold tracking-widest uppercase mb-3">{post.category}</p>
        <h1 className="font-display font-bold text-white text-3xl md:text-4xl leading-tight mb-4">{post.title}</h1>
        <p className="text-charcoal-400 text-lg mb-10">{post.description}</p>
        <div className="prose-blog" dangerouslySetInnerHTML={{ __html: post.content_html }} />
      </article>

      <footer className="border-t border-charcoal-800 py-8 text-center">
        <p className="text-charcoal-500 text-xs">
          Published by {site.name} &middot; Powered by{' '}
          <Link href="/sesigo-seo" className="text-amber-500 hover:text-amber-400">SESIGO SEO</Link>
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
