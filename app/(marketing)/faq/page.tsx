import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import CTABand from '@/components/CTABand'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'FAQs — Website Design, Pricing & Timelines | SHG Designs',
  description:
    "Answers to common questions about SHG Designs' website packages, pricing, timelines, hosting, and support for Botswana businesses.",
  alternates: { canonical: `${SITE_URL}/faq` },
  openGraph: {
    title: 'FAQs — Website Design, Pricing & Timelines | SHG Designs',
    description:
      "Answers to common questions about SHG Designs' website packages, pricing, timelines, hosting, and support for Botswana businesses.",
    url: `${SITE_URL}/faq`,
  },
}

const faqs = [
  {
    q: 'How much does a website cost in Botswana?',
    a: (
      <>
        Packages start from P1,800 for a focused landing site, with most businesses landing in the
        P3,500–P6,500 range once domain, email, and CMS are included. See our full{' '}
        <Link href="/blog/website-cost-botswana" className="text-amber-500 hover:text-amber-400 underline">
          pricing guide
        </Link>{' '}
        and{' '}
        <Link href="/pricing" className="text-amber-500 hover:text-amber-400 underline">
          pricing page
        </Link>{' '}
        for details.
      </>
    ),
  },
  {
    q: 'How long does it take to build a website?',
    a: 'A Starter site typically launches within 1–2 weeks. A Business or Full Digital Infrastructure build usually takes 2–4 weeks, depending on content and revisions.',
  },
  {
    q: 'Do you handle my domain and email too?',
    a: 'Yes — domain registration (.co.bw or .com), business email, and website are handled by one team, so nothing falls between the cracks.',
  },
  {
    q: 'Can I accept Orange Money or Smega payments on my site?',
    a: (
      <>
        Yes, we integrate local payment rails alongside standard card payments — see our guide on{' '}
        <Link href="/blog/orange-money-smega-payments" className="text-amber-500 hover:text-amber-400 underline">
          accepting Orange Money & Smega online
        </Link>
        .
      </>
    ),
  },
  {
    q: 'What if I only need one service (e.g. just a domain, or just email)?',
    a: "That's fine — every service is available on its own, though most clients save by bundling.",
  },
  {
    q: 'Do you offer ongoing support after launch?',
    a: 'Yes, hosting and maintenance is available from P150/month, covering updates, backups, and support.',
  },
  {
    q: 'Do you offer payment plans?',
    a: 'Ask us on WhatsApp — we can discuss options depending on the size of the project.',
  },
  {
    q: 'Where are you based?',
    a: 'Gaborone, Botswana. We work with clients across Botswana and remotely with African and diaspora businesses.',
  },
]

// Plain-text versions for schema (JSX isn't valid schema content)
const faqSchemaText = [
  {
    q: 'How much does a website cost in Botswana?',
    a: 'Packages start from P1,800 for a focused landing site, with most businesses landing in the P3,500-P6,500 range once domain, email, and CMS are included.',
  },
  {
    q: 'How long does it take to build a website?',
    a: 'A Starter site typically launches within 1-2 weeks. A Business or Full Digital Infrastructure build usually takes 2-4 weeks, depending on content and revisions.',
  },
  {
    q: 'Do you handle my domain and email too?',
    a: 'Yes - domain registration (.co.bw or .com), business email, and website are handled by one team, so nothing falls between the cracks.',
  },
  {
    q: 'Can I accept Orange Money or Smega payments on my site?',
    a: 'Yes, SHG Designs integrates local payment rails such as Orange Money and Smega alongside standard card payments.',
  },
  {
    q: 'What if I only need one service (e.g. just a domain, or just email)?',
    a: "That's fine - every service is available on its own, though most clients save by bundling.",
  },
  {
    q: 'Do you offer ongoing support after launch?',
    a: 'Yes, hosting and maintenance is available from P150/month, covering updates, backups, and support.',
  },
  {
    q: 'Do you offer payment plans?',
    a: 'Ask us on WhatsApp - we can discuss options depending on the size of the project.',
  },
  {
    q: 'Where are you based?',
    a: 'Gaborone, Botswana. We work with clients across Botswana and remotely with African and diaspora businesses.',
  },
]

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqSchemaText.map(({ q, a }) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        }}
      />

      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Straight answers about pricing, timelines, and how we work with Botswana businesses."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
      />

      <section className="section-pad bg-charcoal-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="glass-dark rounded-2xl p-6">
              <h2 className="font-display font-semibold text-white text-lg mb-2">{q}</h2>
              <p className="text-charcoal-300 text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABand
        heading="Still have questions?"
        body="We're happy to talk through your specific project on WhatsApp — no obligation."
        whatsappMessage="Hi SHG Designs, I have a question before getting a quote."
      />
    </>
  )
}
