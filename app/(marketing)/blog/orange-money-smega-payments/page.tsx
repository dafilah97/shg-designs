import type { Metadata } from 'next'
import Link from 'next/link'
import BlogPostLayout, { BlogH2, BlogP, BlogList } from '@/components/BlogPostLayout'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'

const URL_PATH = '/blog/orange-money-smega-payments'

export const metadata: Metadata = {
  title: 'How to Accept Orange Money & Smega Payments on Your Website',
  description:
    'A practical guide to accepting Orange Money and Smega payments online, so Botswana customers can pay you the way they already prefer.',
  alternates: { canonical: `${SITE_URL}${URL_PATH}` },
  openGraph: {
    title: 'How to Accept Orange Money & Smega Payments on Your Website',
    description:
      'A practical guide to accepting Orange Money and Smega payments online, so Botswana customers can pay you the way they already prefer.',
    url: `${SITE_URL}${URL_PATH}`,
    type: 'article',
  },
}

export default function OrangeMoneySmegaPost() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'How to Accept Orange Money & Smega Payments on Your Website',
          description:
            'A practical guide to accepting Orange Money and Smega payments online for Botswana businesses.',
          author: { '@type': 'Organization', name: 'SHG Designs' },
          publisher: { '@type': 'Organization', name: 'SHG Designs' },
          mainEntityOfPage: `${SITE_URL}${URL_PATH}`,
          datePublished: '2026-08-20',
        }}
      />
      <BlogPostLayout
        eyebrow="Payments"
        title="How to Accept Orange Money & Smega Payments on Your Website"
        intro="If your website only accepts card payments, you're asking Botswana customers to change how they already pay just to buy from you. Here's what's involved in fixing that."
        ctaMessage="Hi SHG Designs, I'd like to accept Orange Money/Smega payments on my website."
      >
        <section>
          <BlogH2>Why mobile money matters more than a card-only checkout</BlogH2>
          <BlogP>
            Card ownership and card checkout comfort aren&rsquo;t universal in this market the way mobile money use
            is. For many customers, Orange Money and Smega aren&rsquo;t a backup option — they&rsquo;re the
            default. A website that only takes cards is quietly filtering out a meaningful share of ready-to-buy
            customers.
          </BlogP>
        </section>

        <section>
          <BlogH2>What&rsquo;s involved in integrating local payment options</BlogH2>
          <BlogP>Adding mobile money to a website isn&rsquo;t just flipping a switch — it typically involves:</BlogP>
          <div className="mt-4">
            <BlogList
              items={[
                <><strong className="text-white">Choosing the right payment gateway or aggregator</strong> that supports Orange Money and/or Smega alongside standard card processing.</>,
                <><strong className="text-white">Setting up a merchant account</strong> with the relevant provider(s).</>,
                <><strong className="text-white">Building the checkout flow</strong> so a customer can select mobile money, confirm on their phone, and get an instant order confirmation — without the process feeling clunky or untrustworthy.</>,
                <><strong className="text-white">Testing thoroughly</strong>, since payment failures are one of the fastest ways to lose a sale and a customer&rsquo;s trust.</>,
              ]}
            />
          </div>
        </section>

        <section>
          <BlogH2>What good mobile money checkout looks like</BlogH2>
          <BlogP>
            The best implementations are boring, in a good way: the customer picks their payment method, gets a
            clear prompt on their phone, confirms, and immediately sees a confirmation on your site. No confusing
            redirects, no ambiguity about whether the payment went through.
          </BlogP>
        </section>

        <section>
          <BlogH2>Bundling this with your website build</BlogH2>
          <BlogP>
            If you&rsquo;re building or rebuilding a website anyway, it&rsquo;s far cheaper and cleaner to plan
            payment integration in from the start rather than bolting it on afterward. It affects your checkout
            design, your CMS, and how orders flow into your business — decisions that are much easier to make once,
            upfront.
          </BlogP>
        </section>

        <section>
          <BlogH2>Ready to accept payments the way your customers actually pay?</BlogH2>
          <p className="text-charcoal-300 text-base leading-relaxed">
            SHG Designs builds payment gateway integration — including local rails like Orange Money and Smega —
            directly into your website or online store. Chat with us on WhatsApp to talk through what your business
            needs, or see our{' '}
            <Link href="/services/payment-gateway-integration" className="text-amber-500 hover:text-amber-400 underline">
              payment gateway integration service
            </Link>
            .
          </p>
        </section>
      </BlogPostLayout>
    </>
  )
}
