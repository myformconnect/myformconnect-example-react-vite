import { useState } from 'react'
import { MFC, MFC_CONTACT_ACTION, mfcUrl } from '../mfc'

type Status = { kind: 'idle' | 'loading' | 'ok' | 'err'; message?: string }

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const isPlaceholder = MFC.contactFormUuid === 'YOUR_CONTACT_FORM_UUID'

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (isPlaceholder) {
      setStatus({
        kind: 'err',
        message: 'Set your MyFormConnect Form UUID in src/mfc.ts to enable submissions.',
      })
      return
    }
    setStatus({ kind: 'loading', message: 'Sending…' })
    try {
      const form = e.currentTarget
      const body = new FormData(form)
      const res = await fetch(MFC_CONTACT_ACTION, { method: 'POST', body })
      if (!res.ok) throw new Error('Request failed')
      setStatus({
        kind: 'ok',
        message: 'Thank you! Your message has been sent — I\u2019ll get back to you shortly.',
      })
      form.reset()
    } catch (err) {
      console.error(err)
      setStatus({ kind: 'err', message: 'Something went wrong. Please try again.' })
    }
  }

  const isDone = status.kind === 'ok' || status.kind === 'err'

  return (
    <section id="contact" className="section">
      <div className="section-head">
        <span className="section-kicker">Contact</span>
        <h2>Let&rsquo;s build something</h2>
        <p className="section-sub">
          Have a role, project, or idea in mind? Drop a message — I read everything.
        </p>
      </div>
      {isDone ? (
        <div className={`form-result ${status.kind}`} role="status" aria-live="polite">
          <div className="form-result-icon" aria-hidden="true">
            {status.kind === 'ok' ? '✓' : '!'}
          </div>
          <h3>{status.kind === 'ok' ? 'Thank you!' : 'Hmm, that didn\u2019t work'}</h3>
          <p>{status.message}</p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setStatus({ kind: 'idle' })}
          >
            {status.kind === 'ok' ? 'Send another message' : 'Try again'}
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={onSubmit}>
          <div className="form-row">
            <label>
              <span>Name</span>
              <input name="name" autoComplete="name" required placeholder="Jane Doe" />
            </label>
            <label>
              <span>Email</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="jane@company.com"
              />
            </label>
          </div>
          <label>
            <span>Message</span>
            <textarea name="message" required rows={5} placeholder="Tell me what you're working on…" />
          </label>
          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={status.kind === 'loading'}
            >
              {status.kind === 'loading' ? 'Sending…' : 'Send message'}
            </button>
          </div>
          <p className="form-hint">
            Form delivery is powered by{' '}
            <a href={mfcUrl('home', 'contact-hint')} target="_blank" rel="noopener">
              MyFormConnect
            </a>
            . No backend code required.
          </p>
        </form>
      )}
    </section>
  )
}
