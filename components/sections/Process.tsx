import type { ServicePrices } from '@/lib/prices'

export default function Process({ prices }: { prices: ServicePrices }) {
  const steps = [
    {
      title: 'You tell us what you need',
      text: 'Message us on WhatsApp or fill in the form below. We ask a few questions, then send a written price.',
    },
    {
      title: 'We design and build it',
      text: 'A Starter site usually takes 1 to 2 weeks. Bigger sites and shops take 2 to 4, depending on your content and changes.',
    },
    {
      title: 'It goes live, and we stay on',
      text: `We launch it on your own domain. Hosting, updates, backups and support are available ${prices.hosting.replace(/^From/, 'from')}.`,
    },
  ]

  return (
    <section className="bg-brand-50">
      <div className="wrap section">
        <h2 className="heading">From first message to live website</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-12">
          {steps.map((s) => (
            <li key={s.title}>
              <h3 className="text-xl font-bold text-brand-950">{s.title}</h3>
              <p className="mt-2 text-charcoal-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
