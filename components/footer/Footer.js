import React from 'react'
import Link from 'next/link'
import { getLocale } from 'next-intl/server'
import CookieSettingsButton from '@/components/analytics/CookieSettingsButton'
import { headerFor, localizeHeader } from '@/components/sis-home/content/header'
import { instrumentSans, newsreader } from '@/components/sis-home/components/fonts'
import { gaId } from '@/libs/analytics'
import { kvkkFor } from '@/libs/kvkk'
import FooterWindow from './FooterWindow'
import { FOOTER } from './footerContent'
import './footer.css'

const LANGS = ['tr', 'en', 'fr', 'de']

export default async function Footer() {
  const locale = await getLocale()
  const t = FOOTER[locale] || FOOTER.en
  const solutions = localizeHeader(headerFor(locale), locale).solutions.items
    .map((s) => ({ id: s.href.split('/').filter(Boolean).pop(), title: s.title, href: s.href.replace(/\/$/, ''), solution: true }))
    .filter((s) => t.items[s.id])
  const pages = [['projects', t.work], ['about', t.about], ['blogs', t.blogs], ['contact', t.contact]]
    .map(([id, title]) => ({ id, title, href: `/${locale}/${id}` }))

  return (
    <footer className={`pnf ${instrumentSans.className}`}>
      <FooterWindow entries={[...solutions, ...pages]} t={t} serif={newsreader.className} />
      <div className="pnf-legal">
        <address className="pnf-co">
          <b>© {new Date().getFullYear()} Peaknova Yazılım ve Bilgi Teknolojileri Ticaret Ltd. Şti.</b>
          <span>Fikirtepe Mah. Rüzgar Sk. A1 Blok No: 44 A İç Kapı No: 18, Kadıköy / İstanbul</span>
        </address>
        <Link href={`/${locale}/policy`}>{t.policy}</Link>
        <Link href={`/${locale}/kvkk`}>{kvkkFor(locale).link}</Link>
        {gaId() ? <CookieSettingsButton locale={locale} className="pnf-link" /> : null}
        <nav className="pnf-lang" aria-label={t.lang}>
          {LANGS.map((l) => <a key={l} href={`/${l}`} hrefLang={l} aria-current={l === locale ? 'true' : undefined}>{l.toUpperCase()}</a>)}
        </nav>
        <a href="#">{t.top} <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  )
}
