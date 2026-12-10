import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import CTABand from '@/components/CTABand'
import QuestionList from '@/components/QuestionList'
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
        <Link href="/blog/website-cost-botswana" className="link">
          pricing guide
        </Link>{' '}
        and{' '}
        <Link href="/pricing" className="link">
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
    a: 'Yes. One team handles your domain (.co.bw or .com), business email and website.',
  },
  {
    q: 'Can I accept Orange Money or Smega payments on my site?',
    a: (
      <>
        Yes. We set up Orange Money and Smega alongside card payments. See our guide to{' '}
        <Link href="/blog/orange-money-smega-payments" className="link">
          accepting Orange Money & Smega online
        </Link>
        .
      </>
    ),
  },
  {
    q: 'What if I only need one service (e.g. just a domain, or just email)?',
    a: "That's fine. Every service is available on its own, though most clients save by bundling.",
  },
  {
    q: 'Do you offer ongoing support after launch?',
    a: 'Yes, hosting and maintenance is available from P150/month, covering updates, backups, and support.',
  },
  {
    q: 'Do you offer payment plans?',
    a: 'Ask us on WhatsApp. We can discuss options depending on the size of the project.',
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
    a: 'Yes. One team handles your domain (.co.bw or .com), business email and website.',
  },
  {
    q: 'Can I accept Orange Money or Smega payments on my site?',
    a: 'Yes, SHG Designs integrates local payment rails such as Orange Money and Smega alongside standard card payments.',
  },
  {
    q: 'What if I only need one service (e.g. just a domain, or just email)?',
    a: "That's fine. Every service is available on its own, though most clients save by bundling.",
  },
  {
    q: 'Do you offer ongoing support after launch?',
    a: 'Yes, hosting and maintenance is available from P150/month, covering updates, backups, and support.',
  },
  {
    q: 'Do you offer payment plans?',
    a: 'Ask us on WhatsApp. We can discuss options depending on the size of the project.',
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
        title="Frequently asked questions"
        description="Prices, timelines and how we work."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
      />

      <section className="bg-white">
        <div className="wrap section">
          <QuestionList items={faqs} />
        </div>
      </section>

      <CTABand
        heading="Still have questions?"
        body="Ask us on WhatsApp. It costs nothing to ask."
        whatsappMessage="Hi SHG Designs, I have a question before getting a quote."
      />
    </>
  )
}
