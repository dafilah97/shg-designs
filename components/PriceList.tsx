import Link from 'next/link'
import type { ServicePrices } from '@/lib/prices'
import { SERVICES } from '@/lib/services'

export default function PriceList({ prices }: { prices: ServicePrices }) {
  return (
    <ul className="border-t-2 border-brand-800">
      {SERVICES.map((s) => (
        <li
          key={s.name}
          className="grid gap-x-8 gap-y-1 border-b border-brand-200 py-5 sm:grid-cols-[1fr_auto] lg:grid-cols-[1fr_1.5fr_auto] lg:items-baseline"
        >
          <h3 className="text-xl font-bold text-brand-950">
            {s.href ? (
              <Link href={s.href} className="underline decoration-brand-300 decoration-2 underline-offset-4 hover:decoration-brand-700">
                {s.name}
              </Link>
            ) : (
              s.name
            )}
          </h3>
          <p className="text-charcoal-600 sm:row-start-2 lg:row-start-auto">{s.text}</p>
          <p className="text-lg font-bold text-brand-700 sm:text-right lg:min-w-[11rem]">{prices[s.priceKey]}</p>
        </li>
      ))}
    </ul>
  )
}
