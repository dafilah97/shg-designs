import type { Metadata } from 'next'
import Link from 'next/link'
import BlogPostLayout, { BlogH2, BlogP, BlogList, BlogOrderedList } from '@/components/BlogPostLayout'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'

const URL_PATH = '/blog/website-cost-botswana'

export const metadata: Metadata = {
  title: 'How Much Does a Website Cost in Botswana? 2026 Price Guide',
  description:
    'A clear breakdown of what a website actually costs in Botswana in 2026 — from a simple landing page to a full online store — so you can budget with confidence.',
  alternates: { canonical: `${SITE_URL}${URL_PATH}` },
  openGraph: {
    title: 'How Much Does a Website Cost in Botswana? 2026 Price Guide',
    description:
      'A clear breakdown of what a website actually costs in Botswana in 2026 — from a simple landing page to a full online store.',
    url: `${SITE_URL}${URL_PATH}`,
    type: 'article',
  },
}

export default function WebsiteCostBotswanaPost() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'How Much Does a Website Cost in Botswana? A 2026 Price Guide',
          description:
            'A clear breakdown of what a website actually costs in Botswana in 2026, from a simple landing page to a full online store.',
          author: { '@type': 'Organization', name: 'SHG Designs' },
          publisher: { '@type': 'Organization', name: 'SHG Designs' },
          mainEntityOfPage: `${SITE_URL}${URL_PATH}`,
          datePublished: '2026-08-20',
        }}
      />
      <BlogPostLayout
        eyebrow="Pricing"
        title="How Much Does a Website Cost in Botswana? A 2026 Price Guide"
        intro="If you've searched for &ldquo;website cost Botswana&rdquo; and come away with more questions than answers, you're not alone. Here's what actually drives the cost, and what you should expect to pay in 2026."
        ctaMessage="Hi SHG Designs, I'd like a quote for a website."
      >
        <section>
          <BlogH2>What affects the price of a website in Botswana</BlogH2>
          <BlogP>A website&rsquo;s price isn&rsquo;t random — it comes down to a handful of factors:</BlogP>
          <div className="mt-4">
            <BlogList
              items={[
                <><strong className="text-white">Number of pages and complexity.</strong> A single landing page costs far less than a multi-page site with a blog, service pages, and a booking system.</>,
                <><strong className="text-white">Whether you need e-commerce.</strong> Adding a product catalogue, cart, and checkout is a bigger build than an informational site.</>,
                <><strong className="text-white">Payment integration.</strong> Connecting card payments is one thing; integrating local options like Orange Money or Smega takes extra setup.</>,
                <><strong className="text-white">Domain and email.</strong> Some agencies quote the website only and leave you to sort out your own domain and business email separately — which adds cost and hassle later.</>,
                <><strong className="text-white">Ongoing hosting and support.</strong> A one-time build fee often doesn&rsquo;t include hosting, updates, or support after launch.</>,
              ]}
            />
          </div>
        </section>

        <section>
          <BlogH2>Typical price ranges in Botswana (2026)</BlogH2>
          <BlogList
            items={[
              <><strong className="text-white">Basic landing page:</strong> roughly P1,200–P2,500 — a small number of sections, minimal functionality.</>,
              <><strong className="text-white">Full business website:</strong> roughly P3,000–P5,000 — multiple pages, a content management system, domain and email included.</>,
              <><strong className="text-white">E-commerce or booking site with payment integration:</strong> roughly P5,500–P10,000+, depending on catalogue size and payment complexity.</>,
            ]}
          />
          <p className="text-charcoal-300 text-base leading-relaxed mt-4">
            At SHG Designs, our packages start at P1,800 for a Starter site and scale up to P6,500+ for a full
            digital infrastructure build (website, domain, email, CMS, and payment gateway together) — see our
            full <Link href="/pricing" className="text-amber-500 hover:text-amber-400 underline">pricing page</Link>.
          </p>
        </section>

        <section>
          <BlogH2>Questions to ask before you pay for a website</BlogH2>
          <BlogOrderedList
            items={[
              'Does the price include my domain and business email, or just the site itself?',
              'Can I accept the payment methods my customers actually use — including Orange Money or Smega, not just cards?',
              'Who hosts the site, and what happens if something breaks after launch?',
              'How many rounds of revisions are included?',
              'Will I be able to update the content myself, or do I need to pay someone every time?',
            ]}
          />
        </section>

        <section>
          <BlogH2>The real cost of the cheapest option</BlogH2>
          <BlogP>
            The lowest quotes in this market usually leave out something important — a domain, email, hosting, or
            support — which shows up as an unexpected cost a few months later. When you&rsquo;re comparing quotes,
            ask what&rsquo;s <em>not</em> included, not just the headline price.
          </BlogP>
        </section>

        <section>
          <BlogH2>Get a straight answer for your business</BlogH2>
          <p className="text-charcoal-300 text-base leading-relaxed">
            Every business is different, so the fastest way to know what your website will actually cost is to
            tell us what you need. Chat with us on WhatsApp for a free, no-obligation quote, or see our{' '}
            <Link href="/pricing" className="text-amber-500 hover:text-amber-400 underline">pricing packages</Link>.
          </p>
        </section>
      </BlogPostLayout>
    </>
  )
}
