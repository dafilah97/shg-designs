'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import {
  Loader2, Copy, Check, Trash2, Eye, EyeOff, Sparkles, User, RefreshCw,
} from 'lucide-react'
import { createClient } from '@/lib/supabase'
import { SITE_URL } from '@/lib/constants'
import type { SesigoSite, SesigoGeneratedPost } from '@/lib/types'

export default function SiteDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [site, setSite] = useState<SesigoSite | null>(null)
  const [posts, setPosts] = useState<SesigoGeneratedPost[]>([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [notFound, setNotFound] = useState(false)

  const fetchData = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    const [{ data: siteData }, { data: postsData }] = await Promise.all([
      supabase.from('sites').select('*').eq('id', params.id).maybeSingle(),
      supabase.from('generated_posts').select('*').eq('site_id', params.id).order('created_at', { ascending: false }),
    ])
    if (!siteData) {
      setNotFound(true)
    } else {
      setSite(siteData)
      setPosts(postsData ?? [])
    }
    setLoading(false)
  }, [params.id])

  useEffect(() => { fetchData() }, [fetchData])

  const embedSnippet = site
    ? `<div id="sesigo-seo-blog" data-site="${site.api_key}"></div>\n<script src="${SITE_URL}/sesigo-seo-widget.js" async></script>`
    : ''

  const copySnippet = async () => {
    await navigator.clipboard.writeText(embedSnippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const togglePostStatus = async (post: SesigoGeneratedPost) => {
    setBusy(post.id)
    const nextStatus = post.status === 'published' ? 'draft' : 'published'
    const res = await fetch(`/api/sesigo-seo/posts/${post.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    })
    if (res.ok) setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, status: nextStatus } : p)))
    setBusy(null)
  }

  const deletePost = async (id: string) => {
    if (!confirm('Delete this post permanently?')) return
    setBusy(id)
    const res = await fetch(`/api/sesigo-seo/posts/${id}`, { method: 'DELETE' })
    if (res.ok) setPosts((prev) => prev.filter((p) => p.id !== id))
    setBusy(null)
  }

  const deleteSite = async () => {
    if (!confirm(`Remove "${site?.name}" and all its generated posts? This cannot be undone.`)) return
    const res = await fetch(`/api/sesigo-seo/sites/${params.id}`, { method: 'DELETE' })
    if (res.ok) router.push('/sesigo-seo/dashboard')
  }

  if (loading) {
    return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-amber-500 animate-spin" /></div>
  }

  if (notFound || !site) {
    return (
      <div className="glass-dark rounded-2xl p-16 text-center text-charcoal-400">
        Site not found.
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">{site.name}</h1>
          <p className="text-charcoal-400 mt-1">{site.domain || 'No domain set'}</p>
        </div>
        <button onClick={deleteSite} className="text-sm text-red-400 hover:text-red-300 flex items-center gap-1.5">
          <Trash2 className="w-4 h-4" /> Remove site
        </button>
      </div>

      {/* Content strategy */}
      {site.content_pillars.length > 0 && (
        <div className="glass-dark rounded-2xl p-6">
          <h2 className="font-display font-bold text-white text-lg mb-1">Content strategy</h2>
          <p className="text-charcoal-400 text-sm mb-4">
            Every article is written to serve one of these pillars — derived from your business description, not picked at random.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {site.content_pillars.map((pillar) => {
              const count = posts.filter((p) => p.pillar === pillar).length
              return (
                <div key={pillar} className="flex items-center justify-between gap-3 bg-charcoal-950 border border-charcoal-800 rounded-xl px-4 py-3">
                  <span className="text-charcoal-200 text-sm font-medium">{pillar}</span>
                  <span className="text-amber-500 text-xs font-semibold flex-shrink-0">{count} post{count === 1 ? '' : 's'}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Embed snippet */}
      <div className="glass-dark rounded-2xl p-6">
        <h2 className="font-display font-bold text-white text-lg mb-1">Embed your content</h2>
        <p className="text-charcoal-400 text-sm mb-4">
          Paste this once into any page on your site (e.g. a /blog page). New articles will appear there automatically.
        </p>
        <div className="relative">
          <pre className="bg-charcoal-950 border border-charcoal-800 rounded-xl p-4 text-xs text-charcoal-300 overflow-x-auto whitespace-pre-wrap break-all">
            {embedSnippet}
          </pre>
          <button
            onClick={copySnippet}
            className="absolute top-3 right-3 p-2 bg-charcoal-800 hover:bg-charcoal-700 text-charcoal-300 rounded-lg transition-all duration-200"
            title="Copy snippet"
          >
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Posts */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-white text-lg">Generated posts</h2>
          <button onClick={fetchData} className="p-2 text-charcoal-400 hover:text-white rounded-lg transition-all duration-200">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {posts.length === 0 ? (
          <div className="glass-dark rounded-2xl p-12 text-center text-charcoal-400 text-sm">
            No posts yet. Your first article will appear here after the next scheduled run.
          </div>
        ) : (
          <div className="space-y-3">
            {posts.map((post) => (
              <div key={post.id} className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-4 flex items-start sm:items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-white font-semibold truncate">{post.title}</span>
                    <span className={`px-2 py-0.5 rounded-lg text-xs font-medium border ${
                      post.status === 'published'
                        ? 'bg-green-600/20 border-green-600/30 text-green-400'
                        : 'bg-charcoal-700/40 border-charcoal-600/30 text-charcoal-400'
                    }`}>
                      {post.status === 'published' ? 'Published' : 'Draft'}
                    </span>
                    <span className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium border ${
                      post.source === 'ai'
                        ? 'bg-amber-600/20 border-amber-600/30 text-amber-400'
                        : 'bg-blue-600/20 border-blue-600/30 text-blue-400'
                    }`}>
                      {post.source === 'ai' ? <Sparkles className="w-3 h-3" /> : <User className="w-3 h-3" />}
                      {post.source === 'ai' ? 'AI' : 'Manual'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-0.5 text-charcoal-400 text-xs">
                    <span className="font-medium text-amber-500">{post.category}</span>
                    <span>{new Date(post.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => togglePostStatus(post)}
                    disabled={busy === post.id}
                    className="p-2 border border-charcoal-700 text-charcoal-400 hover:text-white rounded-lg transition-all duration-200 disabled:opacity-40"
                    title={post.status === 'published' ? 'Unpublish' : 'Publish'}
                  >
                    {busy === post.id ? <Loader2 className="w-4 h-4 animate-spin" /> : post.status === 'published' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => deletePost(post.id)}
                    disabled={busy === post.id}
                    className="p-2 border border-charcoal-700 text-charcoal-400 hover:text-red-400 rounded-lg transition-all duration-200 disabled:opacity-40"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
