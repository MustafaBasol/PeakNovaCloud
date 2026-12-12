// Google Analytics is off unless the server has a valid GA4 measurement ID.
export const CONSENT_COOKIE = 'analytics-consent'
export const SETTINGS_EVENT = 'pn-cookie-settings'

export function gaId(env = process.env) {
  const id = (env.GA_MEASUREMENT_ID || '').trim()
  return /^G-[A-Z0-9]{4,20}$/.test(id) ? id : ''
}

export function readConsent(cookieString) {
  const match = new RegExp(`(?:^|;\\s*)${CONSENT_COOKIE}=(granted|denied)(?:;|$)`).exec(cookieString || '')
  return match ? match[1] : ''
}
