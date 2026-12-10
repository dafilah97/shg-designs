import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import CTABand from '@/components/CTABand'
import JsonLd from '@/components/JsonLd'
import PlanCard, { type Plan } from '@/components/PlanCard'
import QuestionList from '@/components/QuestionList'
import { SITE_URL, whatsappLink } from '@/lib/constants'

// Sesigo SEO's signup/login/dashboard live under /sesigo-seo/* on this
// same site now (previously a separate sesigo-seo.netlify.app deployment,
// since consolidated).
const SESIGO_SIGNUP_URL = '/sesigo-seo/signup'

export const metadata: Metadata = {
  title: 'Sesigo SEO — AI Content That Writes and Publishes Itself | SHG Designs',
  description:
    'Sesigo SEO is the AI content engine built by SHG Designs: it writes and publishes SEO articles to your website automatically, on a documented content strategy — no writer, no manual publishing.',
  alternates: { canonical: `${SITE_URL}/sesigo-seo` },
  openGraph: {
    title: 'Sesigo SEO — AI Content That Writes and Publishes Itself',
    description:
      'The AI content engine built by SHG Designs. It writes and publishes SEO articles to your website automatically.',
    url: `${SITE_URL}/sesigo-seo`,
  },
}

const STEPS = [
  {
    title: 'We agree what to write about',
    body: 'You tell us about your business, your customers and the searches you want to appear for. That becomes three to six main topics.',
  },
  {
    title: 'AI writes the articles',
    body: 'Each article is written for one of those topics, choosing the one that needs it most.',
  },
  {
    title: 'They go live on your website',
    body: 'New articles are published on a schedule, with the titles, links and sitemap entries Google looks for.',
  },
]

const signup = { label: 'Create your account', href: SESIGO_SIGNUP_URL }

const PLANS: Plan[] = [
  {
    name: 'Starter',
    price: 'P350',
    period: '/month',
    description: 'One new article a week.',
    features: ['1 website', '1 article a week', 'Embed on any page', 'Email support'],
    cta: signup,
  },
  {
    name: 'Pro',
    price: 'P650',
    period: '/month',
    description: 'For businesses that want to grow faster on Google.',
    features: ['1 website', '3 articles a week', 'Embed on any page', 'Priority support', 'Keyword strategy review'],
    highlight: true,
    cta: signup,
  },
  {
    name: 'Agency',
    price: 'Ask us',
    description: 'For agencies looking after several client websites.',
    features: ['Unlimited websites', 'Custom number of articles', 'White-label option', 'Dedicated support'],
    cta: {
      label: 'Ask on WhatsApp',
      href: whatsappLink("Hi SHG Designs, I'm interested in the Sesigo SEO Agency plan."),
      external: true,
    },
  },
]

const FAQS = [
  {
    q: 'Do you use it yourselves?',
    a: (
      <>
        Yes. Sesigo SEO writes for our own website too. <Link href="/blog" className="link">Read our blog</Link> to see
        what it produces.
      </>
    ),
  },
  {
    q: 'Does SHG Designs have to build my website?',
    a: 'No. You can embed the articles on a website someone else built. It is simplest on a site we have built, because it connects to the same CMS.',
  },
  {
    q: 'Can I check articles before they go live?',
    a: 'Articles publish automatically by default. If you want to approve them first, we can set that up for your account.',
  },
]

export default function SesigoSeoPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: 'AI SEO Content Automation',
          name: 'Sesigo SEO',
          provider: { '@type': 'ProfessionalService', name: 'SHG Designs', alternateName: 'Sesigo Hive Group' },
          areaServed: ['Botswana', 'Africa'],
          url: `${SITE_URL}/sesigo-seo`,
          description:
            'AI content engine that writes and publishes SEO articles to a business website automatically, mapped to a documented content strategy.',
        }}
      />

      <PageHeader
        title="New articles on your website every week, without writing them"
        description="Sesigo SEO is our own tool. It uses AI to write search-friendly articles about your business and publishes them to your website."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Sesigo SEO' }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={SESIGO_SIGNUP_URL} className="btn !bg-white !text-brand-800 hover:!bg-brand-100">Create your account</a>
          <a href="#pricing" className="btn-line !border-brand-300 !text-white hover:!bg-brand-700">See prices</a>
        </div>
      </PageHeader>

      <section className="bg-white">
        <div className="wrap section">
          <h2 className="heading">How it works</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-12">
            {STEPS.map((step) => (
              <li key={step.title}>
                <h3 className="text-xl font-bold text-brand-950">{step.title}</h3>
                <p className="mt-2 text-charcoal-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div id="pricing" className="wrap pb-16 md:pb-24">
          <h2 className="heading">Prices</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {PLANS.map((plan) => <PlanCard key={plan.name} plan={plan} />)}
          </div>
          <p className="mt-6 text-charcoal-600">
            Prices are in pula. Starter and Pro include a free trial, and you do not need a card to sign up.
          </p>
        </div>

        <div className="wrap pb-16 md:pb-24">
          <h2 className="heading mb-8">Common questions</h2>
          <QuestionList items={FAQS} />
        </div>
      </section>

      <CTABand
        heading="Want this on your website?"
        body="Create an account and set up your topics, or ask us about it on WhatsApp first."
        whatsappMessage="Hi SHG Designs, I'd like to learn more about Sesigo SEO for my website."
        whatsappLabel="Ask on WhatsApp"
        secondaryLabel="Create your account"
        secondaryHref={SESIGO_SIGNUP_URL}
      />
    </>
  )
}
