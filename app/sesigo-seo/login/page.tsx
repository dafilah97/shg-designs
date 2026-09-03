'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Hexagon, Mail, Lock, LogIn, Loader2, Eye, EyeOff } from 'lucide-react'
import { createClient } from '@/lib/supabase'

export default function SesigoSeoLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
    if (authError) {
      setError('Invalid email or password.')
      setLoading(false)
    } else {
      router.push('/sesigo-seo/dashboard')
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen bg-charcoal-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/sesigo-seo" className="inline-flex items-center gap-2 mb-6">
            <Hexagon className="w-8 h-8 text-amber-500 fill-amber-600/20" strokeWidth={1.5} />
            <span className="font-display font-bold text-white text-lg">SESIGO <span className="text-gradient">SEO</span></span>
          </Link>
          <h1 className="font-display text-2xl font-bold text-white">Welcome back</h1>
          <p className="text-charcoal-400 text-sm mt-1">Log in to your dashboard</p>
        </div>

        <div className="glass-dark rounded-2xl p-8 shadow-glass">
          <form onSubmit={handleLogin} className="space-y-5">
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
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 pr-10"
                  placeholder="••••••••"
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
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogIn className="w-5 h-5" />}
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>

        <p className="text-center text-charcoal-500 text-sm mt-6">
          New here? <Link href="/sesigo-seo/signup" className="text-amber-500 hover:text-amber-400 font-medium">Start a free trial</Link>
        </p>
      </div>
    </div>
  )
}
