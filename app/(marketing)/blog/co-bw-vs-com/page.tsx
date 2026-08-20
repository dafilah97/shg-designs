import type { Metadata } from 'next'
import Link from 'next/link'
import BlogPostLayout, { BlogH2, BlogP } from '@/components/BlogPostLayout'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'

const URL_PATH = '/blog/co-bw-vs-com'

export const metadata: Metadata = {
  title: '.co.bw vs .com — Which Domain Is Right for Your Botswana Business?',
  description:
    "Choosing between a .co.bw and a .com domain for your Botswana business? Here's how to decide, with the pros and cons of each.",
  alternates: { canonical: `${SITE_URL}${URL_PATH}` },
  openGraph: {
    title: '.co.bw vs .com — Which Domain Is Right for Your Botswana Business?',
    description:
      "Choosing between a .co.bw and a .com domain for your Botswana business? Here's how to decide, with the pros and cons of each.",
    url: `${SITE_URL}${URL_PATH}`,
    type: 'article',
  },
}

export default function CoBwVsComPost() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: '.co.bw vs .com — Which Domain Is Right for Your Botswana Business?',
          description:
            "Choosing between a .co.bw and a .com domain for your Botswana business? Here's how to decide.",
          author: { '@type': 'Organization', name: 'SHG Designs' },
          publisher: { '@type': 'Organization', name: 'SHG Designs' },
          mainEntityOfPage: `${SITE_URL}${URL_PATH}`,
          datePublished: '2026-08-20',
        }}
      />
      <BlogPostLayout
        eyebrow="Domains"
        title=".co.bw vs .com — Which Domain Is Right for Your Botswana Business?"
        intro="One of the first decisions when setting up a website is a small one that's easy to get wrong: which domain extension to register."
        ctaMessage="Hi SHG Designs, I'd like help deciding on a domain for my business."
      >
        <section>
          <BlogH2>What .co.bw signals</BlogH2>
          <BlogP>
            A .co.bw domain immediately tells a visitor — and search engines — that your business is based in
            Botswana. For businesses whose customers are primarily local (retail, trades, hospitality, local
            services), this can be a genuine trust signal: it says &ldquo;we&rsquo;re here, in Botswana, not a
            faceless international site.&rdquo;
          </BlogP>
          <p className="text-charcoal-300 text-base leading-relaxed mt-3">
            <strong className="text-white">Good fit for:</strong> businesses serving mainly Botswana customers,
            government or B2B-facing businesses, brands leaning into local identity.
          </p>
        </section>

        <section>
          <BlogH2>What .com signals</BlogH2>
          <BlogP>
            A .com is the most globally recognised domain extension. It doesn&rsquo;t say anything about where
            you&rsquo;re based, which can be an advantage if you&rsquo;re selling beyond Botswana, targeting a
            diaspora audience, or want a name that reads as international from the start.
          </BlogP>
          <p className="text-charcoal-300 text-base leading-relaxed mt-3">
            <strong className="text-white">Good fit for:</strong> businesses selling regionally or internationally,
            e-commerce brands with ambitions beyond Botswana, businesses whose ideal .co.bw name isn&rsquo;t
            available.
          </p>
        </section>

        <section>
          <BlogH2>Can you have both?</BlogH2>
          <BlogP>
            Yes — and many growing businesses do. A common approach is to register both, point them at the same
            site (or region-specific versions), and let the .co.bw reinforce local trust while the .com covers
            broader reach. It&rsquo;s a small extra cost that removes the decision entirely.
          </BlogP>
        </section>

        <section>
          <BlogH2>What actually matters more than the extension</BlogH2>
          <BlogP>
            Whichever you choose, the domain name itself matters more than the extension: keep it short, easy to
            say over the phone, and easy to spell — especially if word-of-mouth and WhatsApp referrals are a big
            part of how customers find you, which is common for Botswana SMBs.
          </BlogP>
        </section>

        <section>
          <BlogH2>Not sure which is right for you?</BlogH2>
          <p className="text-charcoal-300 text-base leading-relaxed">
            We register and set up domains as part of every website build, and we&rsquo;re happy to walk you
            through the .co.bw vs .com decision for your specific business. Chat with us on WhatsApp, or see our{' '}
            <Link href="/services/domain-registration" className="text-amber-500 hover:text-amber-400 underline">
              domain registration service
            </Link>
            .
          </p>
        </section>
      </BlogPostLayout>
    </>
  )
}
