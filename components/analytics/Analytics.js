'use client'
import React, { useEffect, useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { CONSENT_COOKIE, SETTINGS_EVENT, readConsent } from '@/libs/analytics'
import './analytics.css'

const COPY = {
  tr: { text: 'Ziyaretleri ölçmek için Google Analytics çerezlerini yalnızca izin verirseniz kullanırız.', accept: 'Kabul et', reject: 'Reddet', more: 'Gizlilik Politikası' },
  en: { text: 'We use Google Analytics cookies to measure visits, only if you allow it.', accept: 'Accept', reject: 'Reject', more: 'Privacy Policy' },
  fr: { text: 'Nous utilisons les cookies Google Analytics pour mesurer les visites, uniquement avec votre accord.', accept: 'Accepter', reject: 'Refuser', more: 'Politique de confidentialité' },
  de: { text: 'Wir nutzen Google-Analytics-Cookies zur Besuchsmessung nur mit Ihrer Einwilligung.', accept: 'Akzeptieren', reject: 'Ablehnen', more: 'Datenschutzerklärung' },
}

const listeners = new Set()
const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn) }
const notify = () => listeners.forEach((fn) => fn())

function saveConsent(value) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${CONSENT_COOKIE}=${value}; Path=/; Max-Age=${60 * 60 * 24 * 180}; SameSite=Lax${secure}`
  notify()
}

function removeGaCookies() {
  const host = window.location.hostname
  const domains = ['', host, `.${host.replace(/^www\./, '')}`]
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n === '_ga' || n.startsWith('_ga_'))
    .forEach((name) => domains.forEach((d) => {
      document.cookie = `${name}=; Path=/; Max-Age=0${d ? `; Domain=${d}` : ''}`
    }))
}

function loadGa(id) {
  if (document.getElementById('pn-ga')) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', id)
  const script = document.createElement('script')
  script.id = 'pn-ga'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
  document.head.appendChild(script)
}

export default function Analytics({ id, locale }) {
  // null on the server, '' when the visitor has not chosen yet
  const consent = useSyncExternalStore(subscribe, () => readConsent(document.cookie), () => null)
  const [reopened, setReopened] = useState(false)
  const pathname = usePathname()
  const isAdmin = /^\/(en|fr|de|tr)\/(admin|dashboard)(\/|$)/.test(pathname)
  const t = COPY[locale] || COPY.en

  useEffect(() => {
    const open = () => setReopened(true)
    window.addEventListener(SETTINGS_EVENT, open)
    return () => window.removeEventListener(SETTINGS_EVENT, open)
  }, [])

  useEffect(() => {
    const allowed = consent === 'granted' && !isAdmin
    window[`ga-disable-${id}`] = !allowed
    if (allowed) loadGa(id)
  }, [consent, isAdmin, id])

  const choose = (value) => {
    const withdrawn = consent === 'granted' && value === 'denied'
    saveConsent(value)
    setReopened(false)
    if (withdrawn) {
      window[`ga-disable-${id}`] = true
      removeGaCookies()
      window.location.reload()
    }
  }

  if (isAdmin || consent === null || (consent && !reopened)) return null

  return (
    <div className="pn-cc" role="region" aria-label={t.more}>
      <p>{t.text} <a href={`/${locale}/policy#cerezler`}>{t.more}</a></p>
      <div>
        <button type="button" onClick={() => choose('denied')}>{t.reject}</button>
        <button type="button" onClick={() => choose('granted')}>{t.accept}</button>
      </div>
    </div>
  )
}
