import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Sparkles, FileText, Link2, Zap, Globe, ShieldCheck, Target, ArrowRight, Check,
} from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import CTABand from '@/components/CTABand'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'

// Sesigo SEO's own app (signup/login/dashboard) is a separate product —
// same multi-tenant engine, its own domain, so account creation doesn't
// duplicate auth infrastructure that already exists and works there.
const SESIGO_APP_URL = 'https://sesigo-seo.netlify.app'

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
    icon: FileText,
    title: 'We map your content strategy',
    body: 'Business, audience, and target keywords get turned into 3-6 content pillars — the real themes your site should own on Google.',
  },
  {
    icon: Sparkles,
    title: 'AI writes on-strategy articles',
    body: "Each new article is assigned to whichever pillar needs coverage — never a random topic, always a deliberate one.",
  },
  {
    icon: Link2,
    title: 'It publishes itself',
    body: 'New articles go live on your site on a schedule, with proper technical SEO — structured data, canonical URLs, sitemap listing — no manual work.',
  },
]

const FEATURES = [
  { icon: Zap, title: 'Fully automatic', body: 'Set it up once. New content ships on a schedule with zero manual effort.' },
  { icon: Globe, title: 'Built on your own site', body: "Content publishes directly into your site's own CMS — it's yours, not a third-party widget." },
  { icon: ShieldCheck, title: 'Technical SEO, handled', body: 'Structured data, canonical URLs, and sitemap inclusion on every article, done the same way every time.' },
  { icon: Target, title: 'Guaranteed strategic fit', body: "Every post is tagged to one of your business's content pillars — provably on-strategy, not just AI output." },
]

const PLANS = [
  {
    name: 'Starter',
    price: 'P350',
    period: '/month',
    description: 'One website, one new article a week.',
    features: ['1 website', '1 article / week', 'Embed on any page', 'Email support'],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: 'P650',
    period: '/month',
    description: 'For businesses ready to move faster on search.',
    features: ['1 website', '3 articles / week', 'Embed on any page', 'Priority support', 'Keyword strategy review'],
    highlighted: true,
  },
  {
    name: 'Agency',
    price: 'Contact us',
    period: '',
    description: 'Managing SEO content for multiple client websites.',
    features: ['Unlimited websites', 'Custom article volume', 'White-label option', 'Dedicated support'],
    highlighted: false,
  },
]

const FAQS = [
  {
    q: 'Is this the same thing running on the SHG Designs website?',
    a: 'Yes — every article on our own blog is written by Sesigo SEO. It\'s not a pitch for something untested; it\'s the exact system generating this site\'s content right now.',
  },
  {
    q: 'Do I need a Sesigo Hive Group website already?',
    a: "No, but it works best on a site we've built, since it plugs straight into the same CMS. If you're not an SHG Designs client yet, ask us about adding it alongside a new build.",
  },
  {
    q: 'Can I review articles before they go live?',
    a: 'By default no — that\'s the point, it runs itself. If you want a review step before publishing, we can set that up for your account.',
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
        eyebrow="Sesigo SEO"
        title="Your website writes itself."
        description="Sesigo SEO is the AI content engine we built in-house — it researches, writes, and publishes SEO articles to your site automatically, on a real content strategy, not a random topic generator."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Sesigo SEO' }]}
      />

      <div className="bg-charcoal-950 pb-16 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a href={`${SESIGO_APP_URL}/signup`} className="btn-primary flex items-center gap-2">
          Create your account <ArrowRight className="w-4 h-4" />
        </a>
        <a href="#pricing" className="btn-outline">See pricing</a>
      </div>

      {/* How it works */}
      <section className="section-pad bg-charcoal-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-amber-500 text-xs font-semibold tracking-widest uppercase">How it works</span>
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl mt-3">Three steps. Then it runs itself.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {STEPS.map((step, i) => (
              <div key={step.title} className="glass-dark rounded-2xl p-7 relative">
                <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-amber-600 text-white text-sm font-bold flex items-center justify-center shadow-glow-amber">
                  {i + 1}
                </span>
                <step.icon className="w-8 h-8 text-amber-500 mb-4" />
                <h3 className="font-display font-bold text-white text-lg mb-2">{step.title}</h3>
                <p className="text-charcoal-300 text-sm leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-pad bg-charcoal-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="text-center sm:text-left">
                <f.icon className="w-6 h-6 text-amber-500 mb-3 mx-auto sm:mx-0" />
                <h3 className="font-display font-bold text-white text-base mb-1.5">{f.title}</h3>
                <p className="text-charcoal-400 text-sm leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section-pad bg-charcoal-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-amber-500 text-xs font-semibold tracking-widest uppercase">Pricing</span>
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl mt-3">Simple, per website</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 items-start">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-8 border card-hover flex flex-col ${
                  plan.highlighted
                    ? 'bg-gradient-to-br from-amber-600/15 to-amber-900/5 border-amber-500/40 lg:scale-105 shadow-glow-amber'
                    : 'bg-charcoal-900/40 border-charcoal-700'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-600 text-white text-xs font-bold rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display font-bold text-white text-xl mb-1">{plan.name}</h3>
                <p className="text-charcoal-400 text-sm mb-5">{plan.description}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="font-display font-bold text-white text-3xl">{plan.price}</span>
                  <span className="text-charcoal-400 text-sm">{plan.period}</span>
                </div>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-charcoal-300">
                      <Check className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={plan.name === 'Agency' ? 'https://wa.me/26777338635?text=Hi%20SHG%20Designs%2C%20I%27m%20interested%20in%20the%20Sesigo%20SEO%20Agency%20plan.' : `${SESIGO_APP_URL}/signup`}
                  target={plan.name === 'Agency' ? '_blank' : undefined}
                  rel={plan.name === 'Agency' ? 'noopener noreferrer' : undefined}
                  className={`block text-center px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    plan.highlighted
                      ? 'bg-amber-600 hover:bg-amber-500 text-white'
                      : 'border border-amber-600 text-amber-500 hover:bg-amber-600 hover:text-white'
                  }`}
                >
                  {plan.name === 'Agency' ? 'Chat on WhatsApp' : 'Create your account'}
                </a>
              </div>
            ))}
          </div>
          <p className="text-center text-charcoal-500 text-xs mt-8">
            Prices in Botswana Pula. Starter and Pro include a free trial — no card required to sign up.
          </p>
        </div>
      </section>

      {/* Proof */}
      <section className="section-pad bg-charcoal-900 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-white text-2xl md:text-3xl mb-4">See it running right now</h2>
          <p className="text-charcoal-300 mb-8">
            Every article on our own blog is written and published by Sesigo SEO — no separate demo, this is the real thing.
          </p>
          <Link href="/blog" className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 font-semibold">
            Read the blog it writes <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-charcoal-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-amber-500 text-xs font-semibold tracking-widest uppercase">FAQ</span>
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl mt-3">Questions, answered</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((item) => (
              <div key={item.q} className="glass-dark rounded-2xl p-6">
                <h3 className="font-display font-bold text-white text-base mb-2">{item.q}</h3>
                <p className="text-charcoal-300 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        heading="Want Sesigo SEO running on your site?"
        body="Create your account and set up your content strategy in a couple of minutes — or ask us on WhatsApp first if you'd rather talk it through."
        whatsappMessage="Hi SHG Designs, I'd like to learn more about Sesigo SEO for my website."
        whatsappLabel="Ask on WhatsApp"
        secondaryLabel="Create your account"
        secondaryHref={`${SESIGO_APP_URL}/signup`}
      />
    </>
  )
}
