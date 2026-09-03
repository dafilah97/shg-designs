'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, Sparkles } from 'lucide-react'

export default function NewSitePage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [domain, setDomain] = useState('')
  const [businessDescription, setBusinessDescription] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [keywords, setKeywords] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await fetch('/api/sesigo-seo/sites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        domain: domain || null,
        business_description: businessDescription,
        target_audience: targetAudience,
        keywords: keywords.split(',').map((k) => k.trim()).filter(Boolean),
      }),
    })

    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      setError(body.error || 'Something went wrong. Please try again.')
      setLoading(false)
      return
    }

    const site = await res.json()
    router.push(`/sesigo-seo/dashboard/sites/${site.id}`)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-white">Add your website</h1>
        <p className="text-charcoal-400 mt-1">Tell us about the business so the AI can write content that actually fits.</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-dark rounded-2xl p-8 space-y-5">
        <div>
          <label className="block text-charcoal-300 text-sm font-medium mb-1.5">Business / site name *</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="e.g. Veetro's Restaurant" />
        </div>

        <div>
          <label className="block text-charcoal-300 text-sm font-medium mb-1.5">Website domain</label>
          <input value={domain} onChange={(e) => setDomain(e.target.value)} className="input-field" placeholder="e.g. veetros.co.bw" />
        </div>

        <div>
          <label className="block text-charcoal-300 text-sm font-medium mb-1.5">What does this business do? *</label>
          <textarea
            required
            rows={3}
            value={businessDescription}
            onChange={(e) => setBusinessDescription(e.target.value)}
            className="input-field resize-none"
            placeholder="e.g. A casual dining restaurant in Gaborone specializing in grilled meats and local Botswana dishes, with delivery."
          />
        </div>

        <div>
          <label className="block text-charcoal-300 text-sm font-medium mb-1.5">Who are you trying to reach?</label>
          <input
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value)}
            className="input-field"
            placeholder="e.g. Families and young professionals in Gaborone looking for dinner or delivery"
          />
        </div>

        <div>
          <label className="block text-charcoal-300 text-sm font-medium mb-1.5">Target keywords (comma separated)</label>
          <input
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            className="input-field"
            placeholder="e.g. restaurant Gaborone, food delivery Gaborone, best grill Botswana"
          />
        </div>

        {error && (
          <div className="px-4 py-3 bg-red-900/30 border border-red-700/40 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3 bg-amber-600 hover:bg-amber-500 disabled:opacity-60 text-white font-semibold rounded-xl transition-all duration-200 shadow-glow-amber"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          {loading ? 'Setting up…' : 'Create site'}
        </button>
      </form>
    </div>
  )
}
