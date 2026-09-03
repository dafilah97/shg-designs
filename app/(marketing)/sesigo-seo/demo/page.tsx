import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Sesigo SEO — Live Embed Demo | SHG Designs',
  description: 'See the Sesigo SEO embed widget running live, pulling real AI-generated articles.',
  alternates: { canonical: `${SITE_URL}/sesigo-seo/demo` },
  robots: { index: false, follow: false },
}

export default function SesigoSeoDemoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sesigo SEO"
        title="Live embed demo"
        description="This is the exact widget snippet a customer pastes into their own site — running here, unmodified, pulling real articles from a live Sesigo SEO account."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Sesigo SEO', href: '/sesigo-seo' }, { label: 'Demo' }]}
      />

      <section className="section-pad bg-charcoal-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div id="sesigo-seo-blog" data-site="c0d5a87f5c6a915a400038d1e255bf93df2de27e580e1aa3"></div>
          <script src="https://sesigohivegroup.co.bw/sesigo-seo-widget.js" async></script>
        </div>
      </section>
    </>
  )
}
