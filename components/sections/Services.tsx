import Link from 'next/link'
import PriceList from '@/components/PriceList'
import type { ServicePrices } from '@/lib/prices'

export default function Services({ prices }: { prices: ServicePrices }) {
  return (
    <section id="services" className="bg-white">
      <div className="wrap section">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 className="heading">What we do and what it costs</h2>
          <p className="text-charcoal-600">
            Need a few of these?{' '}
            <Link href="/pricing" className="link">Packages bundle them together</Link>.
          </p>
        </div>
        <PriceList prices={prices} />
      </div>
    </section>
  )
}
