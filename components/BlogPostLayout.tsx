import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import CTABand from '@/components/CTABand'

export default function BlogPostLayout({
  eyebrow,
  title,
  intro,
  children,
  ctaMessage,
}: {
  eyebrow: string
  title: string
  intro: string
  children: React.ReactNode
  ctaMessage: string
}) {
  return (
    <>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={intro}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: eyebrow }]}
      />

      <article className="section-pad bg-charcoal-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">{children}</div>
      </article>

      <CTABand whatsappMessage={ctaMessage} />

      <div className="bg-charcoal-950 pb-16 text-center">
        <Link href="/blog" className="text-amber-500 hover:text-amber-400 text-sm font-semibold transition-colors">
          &larr; Back to all posts
        </Link>
      </div>
    </>
  )
}

export function BlogH2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display font-bold text-white text-2xl md:text-3xl mb-4">{children}</h2>
}

export function BlogP({ children }: { children: React.ReactNode }) {
  return <p className="text-charcoal-300 text-base leading-relaxed">{children}</p>
}

export function BlogList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2.5 text-charcoal-300 text-base leading-relaxed list-disc list-inside marker:text-amber-500">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

export function BlogOrderedList({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="space-y-2.5 text-charcoal-300 text-base leading-relaxed list-decimal list-inside marker:text-amber-500 marker:font-semibold">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ol>
  )
}
