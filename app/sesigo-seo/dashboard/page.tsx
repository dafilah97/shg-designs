import Link from 'next/link'
import { Globe, ArrowRight, PlusCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase-server'
import type { SesigoSite } from '@/lib/types'

export default async function SesigoSeoDashboardPage() {
  const supabase = createClient()
  const { data: sites } = await supabase
    .from('sites')
    .select('*')
    .order('created_at', { ascending: false })

  const typedSites = (sites ?? []) as SesigoSite[]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">Your sites</h1>
        <p className="text-charcoal-400 mt-1">{typedSites.length} site{typedSites.length === 1 ? '' : 's'} connected</p>
      </div>

      {typedSites.length === 0 ? (
        <div className="glass-dark rounded-2xl p-16 text-center">
          <Globe className="w-10 h-10 text-amber-500 mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold text-white mb-2">No sites yet</h2>
          <p className="text-charcoal-400 text-sm mb-6 max-w-sm mx-auto">
            Add your first website to start generating SEO content automatically.
          </p>
          <Link href="/sesigo-seo/dashboard/sites/new" className="btn-primary inline-flex items-center gap-2">
            <PlusCircle className="w-4 h-4" /> Add your first site
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {typedSites.map((site) => (
            <Link
              key={site.id}
              href={`/sesigo-seo/dashboard/sites/${site.id}`}
              className="flex items-center justify-between gap-4 glass-dark rounded-2xl p-5 card-hover"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-white font-semibold truncate">{site.name}</span>
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-medium border ${
                    site.status === 'active'
                      ? 'bg-green-600/20 border-green-600/30 text-green-400'
                      : 'bg-charcoal-700/40 border-charcoal-600/30 text-charcoal-400'
                  }`}>
                    {site.status === 'active' ? 'Active' : 'Paused'}
                  </span>
                  <span className="px-2 py-0.5 rounded-lg text-xs font-medium border bg-amber-600/20 border-amber-600/30 text-amber-400 capitalize">
                    {site.plan}
                  </span>
                </div>
                <p className="text-charcoal-400 text-sm truncate">{site.domain || 'No domain set'}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-charcoal-500 flex-shrink-0" />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
