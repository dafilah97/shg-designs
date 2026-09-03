'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import {
  Loader2, RefreshCw, ExternalLink, Trash2, Sparkles, User, Eye, EyeOff,
} from 'lucide-react'
import { createClient } from '@/lib/supabase'
import { CONTENT_PILLARS } from '@/lib/content-strategy'
import type { BlogPost } from '@/lib/types'

export default function BlogAdmin() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState<string | null>(null)

  const fetchPosts = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    const { data } = await supabase
      .from('blog_posts')
      .select('*')
      .order('created_at', { ascending: false })
    setPosts(data ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchPosts() }, [fetchPosts])

  const toggleStatus = async (post: BlogPost) => {
    setBusy(post.id)
    const nextStatus = post.status === 'published' ? 'draft' : 'published'
    const res = await fetch(`/api/blog/${post.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    })
    if (res.ok) {
      setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, status: nextStatus } : p)))
    }
    setBusy(null)
  }

  const deletePost = async (id: string) => {
    if (!confirm('Delete this post permanently? This cannot be undone.')) return
    setBusy(id)
    const res = await fetch(`/api/blog/${id}`, { method: 'DELETE' })
    if (res.ok) setPosts((prev) => prev.filter((p) => p.id !== id))
    setBusy(null)
  }

  const aiCount = posts.filter((p) => p.source === 'ai').length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Blog</h1>
          <p className="text-charcoal-400 mt-1">
            {posts.length} total posts &middot; {aiCount} AI-generated
          </p>
        </div>
        <button onClick={fetchPosts} className="p-2.5 border border-charcoal-700 text-charcoal-400 hover:text-white rounded-xl transition-all duration-200">
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {!loading && posts.length > 0 && (
        <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-5">
          <h2 className="text-white font-semibold text-sm mb-3">Content strategy coverage (Sesigo SEO)</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CONTENT_PILLARS.map((pillar) => {
              const count = posts.filter((p) => p.pillar === pillar).length
              return (
                <div key={pillar} className="flex items-center justify-between gap-3 bg-charcoal-950 border border-charcoal-800 rounded-xl px-4 py-2.5">
                  <span className="text-charcoal-300 text-xs font-medium">{pillar}</span>
                  <span className="text-amber-500 text-xs font-semibold flex-shrink-0">{count}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-amber-500 animate-spin" /></div>
      ) : posts.length === 0 ? (
        <div className="rounded-2xl bg-charcoal-900 border border-charcoal-800 p-16 text-center text-charcoal-400">
          No posts yet. The AI content pipeline will publish here automatically on its schedule.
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
                  {post.pillar && <span>Pillar: {post.pillar}</span>}
                  <span>/blog/{post.slug}</span>
                  <span>{new Date(post.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {post.status === 'published' && (
                  <Link
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    className="p-2 border border-charcoal-700 text-charcoal-400 hover:text-white rounded-lg transition-all duration-200"
                    title="View live"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                )}
                <button
                  onClick={() => toggleStatus(post)}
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
  )
}
