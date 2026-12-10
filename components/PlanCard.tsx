export type Plan = {
  name: string
  price: string
  period?: string
  description: string
  features: string[]
  highlight?: boolean
  cta: { label: string; href: string; external?: boolean }
}

export default function PlanCard({ plan }: { plan: Plan }) {
  const on = plan.highlight
  return (
    <div className={`flex flex-col rounded-lg p-6 sm:p-8 ${on ? 'bg-brand-800 text-white' : 'bg-brand-50 text-brand-950'}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-bold">{plan.name}</h3>
        {on && <span className="text-sm font-medium text-brand-200">Most popular</span>}
      </div>
      <p className="mt-2 text-3xl font-extrabold tracking-tight">
        {plan.price}
        {plan.period && <span className="text-lg font-medium">{plan.period}</span>}
      </p>
      <p className={`mt-3 ${on ? 'text-brand-100' : 'text-charcoal-600'}`}>{plan.description}</p>
      <ul className={`mb-8 mt-6 flex-1 border-t ${on ? 'border-brand-600' : 'border-brand-200'}`}>
        {plan.features.map((f) => (
          <li key={f} className={`border-b py-3 ${on ? 'border-brand-600' : 'border-brand-200'}`}>{f}</li>
        ))}
      </ul>
      <a
        href={plan.cta.href}
        {...(plan.cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={on ? 'btn !bg-white !text-brand-800 hover:!bg-brand-100' : 'btn'}
      >
        {plan.cta.label}
      </a>
    </div>
  )
}
