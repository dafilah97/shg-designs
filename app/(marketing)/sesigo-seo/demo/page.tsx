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
        title="Live embed demo"
        description="This is the same snippet a customer pastes into their own website, showing real articles from a live account."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Sesigo SEO', href: '/sesigo-seo' }, { label: 'Demo' }]}
      />

      <section className="bg-white">
        <div className="wrap section">
          <div id="sesigo-seo-blog" data-site="c0d5a87f5c6a915a400038d1e255bf93df2de27e580e1aa3"></div>
          <script src="https://sesigohivegroup.co.bw/sesigo-seo-widget.js" async></script>
        </div>
      </section>
    </>
  )
}
