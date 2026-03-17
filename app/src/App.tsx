import { useMemo, useState } from 'react'
import './App.css'
import {
  MFC_CONTACT_ACTION,
  MFC_DOCS,
  MFC_GETTING_STARTED,
  MFC_HOME,
  MFC_LEAD_ACTION,
  MFC_SIGNUP,
} from './mfc'

type Status = { kind: 'idle' | 'loading' | 'ok' | 'err'; message?: string }

function useAjaxForm(action: string) {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus({ kind: 'loading', message: 'Submitting…' })

    try {
      const form = e.currentTarget
      const body = new FormData(form)
      const res = await fetch(action, { method: 'POST', body })
      if (!res.ok) throw new Error('Request failed')

      setStatus({ kind: 'ok', message: 'Submitted. Check your MyFormConnect dashboard.' })
      form.reset()
    } catch (err) {
      console.error(err)
      setStatus({ kind: 'err', message: 'Submission failed. Please try again.' })
    }
  }

  return { status, onSubmit }
}

export default function App() {
  const contact = useAjaxForm(MFC_CONTACT_ACTION)
  const lead = useAjaxForm(MFC_LEAD_ACTION)

  const contactStatusClass = useMemo(() => {
    if (contact.status.kind === 'ok') return 'status ok'
    if (contact.status.kind === 'err') return 'status err'
    return 'status'
  }, [contact.status.kind])

  const leadStatusClass = useMemo(() => {
    if (lead.status.kind === 'ok') return 'status ok'
    if (lead.status.kind === 'err') return 'status err'
    return 'status'
  }, [lead.status.kind])

  return (
    <div className="wrap">
      <header>
        <div className="brand">
          <h1>MyFormConnect — React (Vite) demo</h1>
          <p>
            React example that submits two forms to{' '}
            <code>https://myformconnect.io/f/&lt;FORM_UUID&gt;</code>. Replace UUID placeholders
            in <code>src/mfc.ts</code>.
          </p>
        </div>
        <nav className="links">
          <a className="pill" href={MFC_HOME} target="_blank" rel="noreferrer">
            Home
          </a>
          <a className="pill" href={MFC_DOCS} target="_blank" rel="noreferrer">
            Docs
          </a>
          <a className="pill" href={MFC_GETTING_STARTED} target="_blank" rel="noreferrer">
            Getting started
          </a>
          <a className="pill primary" href={MFC_SIGNUP} target="_blank" rel="noreferrer">
            Create free account
          </a>
        </nav>
      </header>

      <div className="grid">
        <section className="card">
          <h2>Contact Us form</h2>
          <p>Basic contact form.</p>
          <div className="note">
            Action URL: <code>{MFC_CONTACT_ACTION}</code>
          </div>

          <form onSubmit={contact.onSubmit}>
            <div className="row">
              <div>
                <label htmlFor="c_name">Full name</label>
                <input id="c_name" name="name" autoComplete="name" required placeholder="Jane Doe" />
              </div>
              <div>
                <label htmlFor="c_email">Email</label>
                <input
                  id="c_email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="jane@company.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="c_message">Message</label>
              <textarea id="c_message" name="message" required placeholder="Write your message…" />
            </div>
            <div className="actions">
              <button type="submit" disabled={contact.status.kind === 'loading'}>
                {contact.status.kind === 'loading' ? 'Submitting…' : 'Send message'}
              </button>
              <span className={contactStatusClass}>{contact.status.message}</span>
            </div>
          </form>
        </section>

        <aside className="card">
          <h2>Lead / Inquiry form</h2>
          <p>Sales-style lead form.</p>
          <div className="note">
            Tip: for localhost testing, enable “Allow Local Development” in MyFormConnect Form
            Settings.
          </div>

          <form onSubmit={lead.onSubmit}>
            <div>
              <label htmlFor="l_company">Company</label>
              <input
                id="l_company"
                name="company"
                autoComplete="organization"
                required
                placeholder="Acme Inc."
              />
            </div>
            <div className="row">
              <div>
                <label htmlFor="l_name">Contact name</label>
                <input id="l_name" name="name" autoComplete="name" required placeholder="Jane Doe" />
              </div>
              <div>
                <label htmlFor="l_email">Work email</label>
                <input
                  id="l_email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="jane@acme.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="l_details">Project details</label>
              <textarea id="l_details" name="details" required placeholder="Tell us what you need…" />
            </div>
            <div className="actions">
              <button type="submit" disabled={lead.status.kind === 'loading'}>
                {lead.status.kind === 'loading' ? 'Submitting…' : 'Submit inquiry'}
              </button>
              <span className={leadStatusClass}>{lead.status.message}</span>
            </div>
          </form>
        </aside>
      </div>

      <footer>Built with Vite + React. MyFormConnect integration is the action URL.</footer>
    </div>
  )
}
