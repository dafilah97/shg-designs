'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Mail, Lock, UserPlus, Loader2, Eye, EyeOff, MailCheck } from 'lucide-react'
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
      <div className="min-h-screen bg-brand-50 flex items-center justify-center px-4">
        <div className="w-full max-w-md text-center bg-white rounded-lg p-8">
          <MailCheck className="w-10 h-10 text-brand-700 mx-auto mb-4" />
          <h1 className="text-xl font-extrabold text-brand-950 mb-2">Check your email</h1>
          <p className="text-charcoal-600 text-sm">
            We sent a confirmation link to <span className="text-brand-950">{email}</span>. Click it, then log in to set up your first site.
          </p>
          <Link href="/sesigo-seo/login" className="btn-line mt-6">Go to login</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/sesigo-seo" className="inline-flex items-center gap-2 mb-6">
            <Image src="/brand/shg-mark.png" alt="" width={33} height={36} />
            <span className="font-bold text-brand-950 text-lg">Sesigo SEO</span>
          </Link>
          <h1 className="text-2xl font-extrabold text-brand-950">Start your free trial</h1>
          <p className="text-charcoal-600 text-sm mt-1">No credit card required</p>
        </div>

        <div className="bg-white rounded-lg p-8">
          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-charcoal-700 text-sm font-medium mb-1.5">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-4 h-4 text-charcoal-500" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="field pl-10"
                  placeholder="you@business.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-charcoal-700 text-sm font-medium mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-4 h-4 text-charcoal-500" />
                <input
                  type={showPw ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="field pl-10 pr-10"
                  placeholder="At least 8 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-3.5 text-charcoal-500 hover:text-charcoal-700"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="px-4 py-3 bg-red-50 border border-red-300 rounded-md text-red-800 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn w-full gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <UserPlus className="w-5 h-5" />}
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>
        </div>

        <p className="text-center text-charcoal-500 text-sm mt-6">
          Already have an account? <Link href="/sesigo-seo/login" className="text-brand-700 underline hover:text-brand-950 font-medium">Log in</Link>
        </p>
      </div>
    </div>
  )
}
