import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

type Crumb = { label: string; href?: string }

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: {
  eyebrow: string
  title: React.ReactNode
  description?: string
  breadcrumbs?: Crumb[]
}) {
  return (
    <section className="relative bg-charcoal-950 overflow-hidden pt-16 pb-14 md:pt-20 md:pb-18">
      <div className="absolute inset-0 hex-bg opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-xs text-charcoal-400 mb-6">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="w-3 h-3 text-charcoal-600" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-amber-400 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-charcoal-300">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <span className="inline-block text-amber-500 text-sm font-semibold tracking-widest uppercase mb-3">
          {eyebrow}
        </span>
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5">
          {title}
        </h1>
        {description && (
          <p className="text-charcoal-300 text-lg leading-relaxed max-w-2xl mx-auto">{description}</p>
        )}
      </div>
    </section>
  )
}
