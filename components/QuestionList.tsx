export default function QuestionList({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <dl className="border-t-2 border-brand-800">
      {items.map(({ q, a }) => (
        <div key={q} className="grid gap-2 border-b border-brand-200 py-6 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <dt className="text-xl font-bold text-brand-950">{q}</dt>
          <dd className="max-w-2xl text-lg text-charcoal-600">{a}</dd>
        </div>
      ))}
    </dl>
  )
}
