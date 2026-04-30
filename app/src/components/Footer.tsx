import { useState } from 'react'
import { MFC, MFC_SUBSCRIBE_ACTION, mfcUrl } from '../mfc'
import { profile, socials } from '../portfolio.config'

type SubStatus = { kind: 'idle' | 'loading' | 'ok' | 'err'; message?: string }

export function Footer() {
  const [status, setStatus] = useState<SubStatus>({ kind: 'idle' })
  const isPlaceholder = MFC.subscribeFormUuid === 'YOUR_SUBSCRIBE_FORM_UUID'

  async function onSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (isPlaceholder) {
      setStatus({
        kind: 'err',
        message: 'Set your MyFormConnect subscribe Form UUID in src/mfc.ts.',
      })
      return
    }
    setStatus({ kind: 'loading', message: 'Subscribing…' })
    try {
      const form = e.currentTarget
      const body = new FormData(form)
      const res = await fetch(MFC_SUBSCRIBE_ACTION, { method: 'POST', body })
      if (!res.ok) throw new Error('Request failed')
      setStatus({ kind: 'ok', message: 'Thanks for subscribing!' })
      form.reset()
    } catch (err) {
      console.error(err)
      setStatus({ kind: 'err', message: 'Something went wrong. Please try again.' })
    }
  }

  const isDone = status.kind === 'ok' || status.kind === 'err'

  return (
    <footer className="site-footer">
      <div className="footer-row">
        <div className="footer-connect">
          <div className="footer-subscribe">
            {isDone ? (
              <div className={`subscribe-result ${status.kind}`} role="status" aria-live="polite">
                <span className="subscribe-result-icon" aria-hidden="true">
                  {status.kind === 'ok' ? '✓' : '!'}
                </span>
                <span className="subscribe-result-text">{status.message}</span>
                <button
                  type="button"
                  className="subscribe-result-reset"
                  onClick={() => setStatus({ kind: 'idle' })}
                >
                  {status.kind === 'ok' ? 'Subscribe another email' : 'Try again'}
                </button>
              </div>
            ) : (
              <form className="subscribe-form" onSubmit={onSubscribe}>
                <label className="subscribe-label" htmlFor="subscribe-email">
                  Get Updates:
                </label>
                <input
                  id="subscribe-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={status.kind === 'loading'}
                >
                  {status.kind === 'loading' ? 'Subscribing…' : 'Subscribe'}
                </button>
              </form>
            )}
          </div>
          <ul className="footer-links" aria-label="Social links">
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-identity">
          <p className="footer-name">{profile.name}</p>
          <p className="footer-meta">
            &copy; {new Date().getFullYear()} &middot; Built with React + Vite
          </p>
          <p className="footer-credit">
            Forms by{' '}
            <a href={mfcUrl('home', 'footer-credit')} target="_blank" rel="noopener">
              MyFormConnect
            </a>
            . Fork this template on{' '}
            <a
              href="https://github.com/myformconnect/myformconnect-example-react-vite"
              target="_blank"
              rel="noopener"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  )
}
