import Link from 'next/link'

type Crumb = { label: string; href?: string }

export default function PageHeader({
  title,
  description,
  breadcrumbs,
  children,
}: {
  title: React.ReactNode
  description?: string
  breadcrumbs?: Crumb[]
  children?: React.ReactNode
}) {
  return (
    <section className="bg-brand-800 text-white">
      <div className="wrap pt-8 pb-12 md:pb-16">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-2 text-sm text-brand-200 mb-8 md:mb-12">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label}>
                {i > 0 && <span aria-hidden="true" className="mr-2">/</span>}
                {crumb.href ? <Link href={crumb.href} className="hover:text-white underline underline-offset-4">{crumb.label}</Link> : crumb.label}
              </span>
            ))}
          </nav>
        )}
        <h1 className="title max-w-4xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg text-brand-100">{description}</p>}
        {children}
      </div>
    </section>
  )
}
