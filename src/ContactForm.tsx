import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import type { Content } from './content'

const TO = 'achraf.antri@ensi-uma.tn'

type Status = 'idle' | 'sending' | 'mail' | 'sent' | 'error'

export default function ContactForm({ t }: { t: Content['contact']['form'] }) {
  const [status, setStatus] = useState<Status>('idle')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('website')) return // honeypot
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const subject = String(data.get('subject') ?? '')
    const message = String(data.get('message') ?? '').trim()

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT
    if (endpoint) {
      setStatus('sending')
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        })
        if (!res.ok) throw new Error(String(res.status))
        setStatus('sent')
        form.reset()
      } catch {
        setStatus('error')
      }
      return
    }

    const body = `${message}\n\n${name}\n${email}`
    const href = `mailto:${TO}?subject=${encodeURIComponent(`[Portfolio] ${subject} - ${name}`)}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setStatus('mail')
  }

  const msg =
    status === 'mail' ? t.successMail : status === 'sent' ? t.successSent : status === 'error' ? t.error : ''

  return (
    <form className="form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="c-name">{t.name}</label>
        <input id="c-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="c-email">{t.email}</label>
        <input id="c-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field full">
        <label htmlFor="c-subject">{t.subject}</label>
        <select id="c-subject" name="subject" defaultValue={t.subjects[0]}>
          {t.subjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="field full">
        <label htmlFor="c-message">{t.message}</label>
        <textarea id="c-message" name="message" rows={6} required placeholder={t.messagePlaceholder} />
      </div>
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-actions full">
        <button className="btn primary" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? t.sending : t.send}
          <Send size={16} />
        </button>
      </div>
      <p className={`form-status ${status}`} role="status" aria-live="polite">
        {msg}
      </p>
    </form>
  )
}
