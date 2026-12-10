'use client'

import { useState } from 'react'
import { SERVICES } from '@/lib/services'
import { DEFAULT_WHATSAPP_URL } from '@/lib/constants'

const BUDGETS = ['Under P2,000', 'P2,000 to P5,000', 'P5,000 to P10,000', 'Over P10,000', 'Not sure yet']
const TIMELINES = ['As soon as possible', 'Within a month', 'In 2 to 3 months', 'No rush']

const EMPTY = { name: '', email: '', phone: '', company: '', service: '', budget: '', timeline: '', message: '' }
type FormData = typeof EMPTY

export default function RequestForm() {
  const [form, setForm] = useState<FormData>(EMPTY)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const bind = (k: keyof FormData) => ({
    id: `quote-${k}`,
    name: k,
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value })),
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Submission failed')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="self-start rounded-lg bg-brand-50 p-6 sm:p-10" role="status">
        <h3 className="text-2xl font-bold text-brand-950">Thanks, {form.name}. We have your request.</h3>
        <p className="mt-3 text-lg text-charcoal-600">
          We will reply to {form.email} within 24 hours. If it is urgent, message us on WhatsApp.
        </p>
        <button type="button" className="btn-line mt-6" onClick={() => { setForm(EMPTY); setStatus('idle') }}>
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="self-start rounded-lg bg-brand-50 p-5 sm:p-10">
      <h3 className="text-2xl font-bold text-brand-950">Request a quote</h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className="label">Your name</label>
          <input {...bind('name')} className="field" autoComplete="name" required />
        </div>
        <div>
          <label htmlFor="quote-email" className="label">Email</label>
          <input {...bind('email')} type="email" className="field" autoComplete="email" required />
        </div>
        <div>
          <label htmlFor="quote-phone" className="label">Phone or WhatsApp (optional)</label>
          <input {...bind('phone')} type="tel" className="field" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="quote-company" className="label">Business name (optional)</label>
          <input {...bind('company')} className="field" autoComplete="organization" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quote-service" className="label">What do you need?</label>
          <select {...bind('service')} className="field" required>
            <option value="">Choose a service</option>
            {SERVICES.map((s) => <option key={s.name}>{s.name}</option>)}
            <option>Several of these</option>
            <option>Something else</option>
          </select>
        </div>
        <div>
          <label htmlFor="quote-budget" className="label">Budget (optional)</label>
          <select {...bind('budget')} className="field">
            <option value="">Choose a range</option>
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="quote-timeline" className="label">When do you need it? (optional)</label>
          <select {...bind('timeline')} className="field">
            <option value="">Choose a time</option>
            {TIMELINES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quote-message" className="label">Tell us about your business (optional)</label>
          <textarea {...bind('message')} rows={5} className="field" />
        </div>
      </div>
      {status === 'error' && (
        <p role="alert" className="mt-5 font-medium text-red-700">
          Your request did not send. Please try again, or{' '}
          <a className="underline" href={DEFAULT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
        </p>
      )}
      <button type="submit" disabled={status === 'sending'} className="btn mt-6 w-full sm:w-auto">
        {status === 'sending' ? 'Sending' : 'Send request'}
      </button>
    </form>
  )
}
