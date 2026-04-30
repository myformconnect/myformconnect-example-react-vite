/**
 * MyFormConnect configuration.
 *
 * 1) Sign up: https://myformconnect.io/users/sign_up
 * 2) Add your deployed site domain in the dashboard.
 * 3) Create a contact form and a subscribe form, then copy each Form UUID below.
 *
 * Docs: https://myformconnect.io/docs/getting-started
 */

export const MFC = {
  home: 'https://myformconnect.io/',
  docs: 'https://myformconnect.io/docs',
  gettingStarted: 'https://myformconnect.io/docs/getting-started',
  signup: 'https://myformconnect.io/users/sign_up',

  contactFormUuid: 'YOUR_CONTACT_FORM_UUID',
  subscribeFormUuid: 'YOUR_SUBSCRIBE_FORM_UUID',
} as const

export const MFC_CONTACT_ACTION = `https://myformconnect.io/f/${MFC.contactFormUuid}`
export const MFC_SUBSCRIBE_ACTION = `https://myformconnect.io/f/${MFC.subscribeFormUuid}`

/**
 * UTM tagging for outbound links to myformconnect.io.
 * Helps MyFormConnect attribute traffic from sites built on this template.
 */
const UTM_PARAMS = {
  utm_source: 'portfolio-template',
  utm_medium: 'referral',
  utm_campaign: 'mfc-deployments',
} as const

type MfcLinkKey = 'home' | 'docs' | 'gettingStarted' | 'signup'

export function mfcUrl(target: MfcLinkKey, content?: string): string {
  const base = MFC[target]
  const params = new URLSearchParams(UTM_PARAMS)
  if (content) params.set('utm_content', content)
  const sep = base.includes('?') ? '&' : '?'
  return `${base}${sep}${params.toString()}`
}
