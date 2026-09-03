'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Hexagon, Mail, Lock, UserPlus, Loader2, Eye, EyeOff, MailCheck } from 'lucide-react'
import { createClient } from '@/lib/supabase'

export default function SesigoSeoSignupPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [checkEmail, setCheckEmail] = useState(false)

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { data, error: authError } = await supabase.auth.signUp({ email, password })
    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }
    if (data.session) {
      router.push('/sesigo-seo/dashboard/sites/new')
      router.refresh()
    } else {
      // Email confirmation is required before a session exists
      setCheckEmail(true)
      setLoading(false)
    }
  }

  if (checkEmail) {
    return (
      <div className="min-h-screen bg-charcoal-950 flex items-center justify-center px-4">
        <div className="w-full max-w-md text-center glass-dark rounded-2xl p-8">
          <MailCheck className="w-10 h-10 text-amber-500 mx-auto mb-4" />
          <h1 className="font-display text-xl font-bold text-white mb-2">Check your email</h1>
          <p className="text-charcoal-400 text-sm">
            We sent a confirmation link to <span className="text-charcoal-200">{email}</span>. Click it, then log in to set up your first site.
          </p>
          <Link href="/sesigo-seo/login" className="btn-outline inline-block mt-6">Go to login</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-charcoal-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/sesigo-seo" className="inline-flex items-center gap-2 mb-6">
            <Hexagon className="w-8 h-8 text-amber-500 fill-amber-600/20" strokeWidth={1.5} />
            <span className="font-display font-bold text-white text-lg">SESIGO <span className="text-gradient">SEO</span></span>
          </Link>
          <h1 className="font-display text-2xl font-bold text-white">Start your free trial</h1>
          <p className="text-charcoal-400 text-sm mt-1">No credit card required</p>
        </div>

        <div className="glass-dark rounded-2xl p-8 shadow-glass">
          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-charcoal-300 text-sm font-medium mb-1.5">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-4 h-4 text-charcoal-500" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                  placeholder="you@business.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-charcoal-300 text-sm font-medium mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-4 h-4 text-charcoal-500" />
                <input
                  type={showPw ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 pr-10"
                  placeholder="At least 8 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-3.5 text-charcoal-500 hover:text-charcoal-300"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="px-4 py-3 bg-red-900/30 border border-red-700/40 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-amber-600 hover:bg-amber-500 disabled:opacity-60 text-white font-semibold rounded-xl transition-all duration-200 shadow-glow-amber mt-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <UserPlus className="w-5 h-5" />}
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>
        </div>

        <p className="text-center text-charcoal-500 text-sm mt-6">
          Already have an account? <Link href="/sesigo-seo/login" className="text-amber-500 hover:text-amber-400 font-medium">Log in</Link>
        </p>
      </div>
    </div>
  )
}
