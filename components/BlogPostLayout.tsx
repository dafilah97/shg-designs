import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import CTABand from '@/components/CTABand'

export default function BlogPostLayout({
  category,
  title,
  intro,
  children,
  ctaMessage,
}: {
  category: string
  title: string
  intro: string
  children: React.ReactNode
  ctaMessage: string
}) {
  return (
    <>
      <PageHeader
        title={title}
        description={intro}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: category }]}
      />
      <article className="bg-white">
        <div className="wrap section">
          <div className="max-w-[44rem] space-y-12">{children}</div>
          <p className="mt-14"><Link href="/blog" className="link">All articles</Link></p>
        </div>
      </article>
      <CTABand whatsappMessage={ctaMessage} />
    </>
  )
}

export function BlogH2({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-brand-950 md:text-3xl">{children}</h2>
}

export function BlogP({ children }: { children: React.ReactNode }) {
  return <p className="text-lg leading-relaxed text-charcoal-700">{children}</p>
}

const listClass = 'space-y-3 pl-6 text-lg leading-relaxed text-charcoal-700 marker:text-brand-600'

export function BlogList({ items }: { items: React.ReactNode[] }) {
  return <ul className={`list-disc ${listClass}`}>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
}

export function BlogOrderedList({ items }: { items: React.ReactNode[] }) {
  return <ol className={`list-decimal ${listClass}`}>{items.map((item, i) => <li key={i}>{item}</li>)}</ol>
}
