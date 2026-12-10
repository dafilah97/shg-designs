'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Hexagon, LogOut, Plus } from 'lucide-react'
import { createClient } from '@/lib/supabase'

export default function DashboardHeader() {
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/sesigo-seo/login')
    router.refresh()
  }

  return (
    <header className="border-b border-charcoal-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/sesigo-seo/dashboard" className="flex items-center gap-2">
          <Hexagon className="w-6 h-6 text-brand-500 fill-brand-600/20" strokeWidth={1.5} />
          <span className="font-display font-bold text-white text-base">SESIGO <span className="text-brand-300">SEO</span></span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/sesigo-seo/dashboard/sites/new" className="flex items-center gap-1.5 px-3 py-2 bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold rounded-xl transition-all duration-200">
            <Plus className="w-4 h-4" /> Add site
          </Link>
          <button
            onClick={handleLogout}
            className="p-2.5 text-charcoal-400 hover:text-red-400 rounded-xl transition-all duration-200"
            title="Sign out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
