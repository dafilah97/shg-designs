import RequestForm from '@/components/sections/RequestForm'
import { BUSINESS, HOURS } from '@/lib/business'
import { DEFAULT_WHATSAPP_URL } from '@/lib/constants'

export default function Contact() {
  return (
    <section id="contact" className="bg-white">
      <div className="wrap section grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div>
          <h2 className="heading">Talk to us</h2>
          <p className="mt-3 text-lg text-charcoal-600">
            WhatsApp is quickest. You can also call during opening hours or send the form.
          </p>
          <ul className="mt-6 text-lg">
            <li><a className="link inline-block py-1.5" href={DEFAULT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
            <li><a className="link inline-block py-1.5" href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></li>
            <li><a className="link inline-block py-1.5 break-all" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
          </ul>

          <h3 className="mt-10 text-xl font-bold text-brand-950">Opening hours</h3>
          <table className="mt-3 w-full max-w-sm">
            <tbody>
              {HOURS.map((h) => (
                <tr key={h.day} className="border-b border-brand-100">
                  <th scope="row" className="py-2 text-left font-normal text-charcoal-600">{h.day}</th>
                  <td className="py-2 text-right font-medium text-brand-950 tabular-nums">
                    {h.opens ? `${h.opens} to ${h.closes}` : 'Closed'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-6 text-charcoal-600">
            {BUSINESS.city}.{' '}
            <a className="link" href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">Find us on Google Maps</a>
          </p>
          <p className="mt-2 text-charcoal-600">
            Already a client?{' '}
            <a className="link" href={BUSINESS.reviewUrl} target="_blank" rel="noopener noreferrer">Leave us a Google review</a>
          </p>
        </div>
        <RequestForm />
      </div>
    </section>
  )
}
