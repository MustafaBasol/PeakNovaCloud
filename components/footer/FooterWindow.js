'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import FlowDiagram from './FlowDiagram'

const EMAIL = 'info@peaknovas.com'
const ICONS = {
  'ai-agents': <><circle cx="5" cy="12" r="2.2" /><path d="M7.2 12h4M11.2 12c3 0 2-6 6-6M11.2 12c3 0 2 6 6 6" /><circle cx="19" cy="6" r="1.8" /><circle cx="19" cy="18" r="1.8" /></>,
  'ai-solutions': <><path d="M5 3.5h9l4 4V14M5 3.5v17h6M8 9h6M8 12.5h4" /><circle cx="16" cy="17" r="3" /><path d="M18.2 19.2L21 22" /></>,
  automation: <path d="M19 9a7.5 7.5 0 0 0-13.5-1M5 15a7.5 7.5 0 0 0 13.5 1M5 3.5V8h4.5M19 20.5V16h-4.5" />,
  'custom-software': <path d="M12 4l9 4.5-9 4.5-9-4.5zM3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5" />,
  'salesforce-crm': <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9.5h18M9 9.5V20" /></>,
  integrations: <path d="M3 5h4c5 0 4 7 9 7h5M3 12h18M3 19h4c5 0 4-7 9-7" />,
  websites: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M6.5 6.6h.01M9 6.6h.01" /></>,
  projects: <><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M8.5 7V4.5h7V7M3 12.5h18" /></>,
  about: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="2.5" /></>,
  blogs: <path d="M4 6h16M4 11h16M4 16h10" />,
  contact: <><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M4 7.5l8 6 8-6" /></>,
}

function Icon({ name, size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
}

/** entries: [{ id, title, href, solution }] in menu order. */
export default function FooterWindow({ entries, t, serif }) {
  const [active, setActive] = useState(entries[0].id)
  const [open, setOpen] = useState(null)
  const [copied, setCopied] = useState(false)
  const current = entries.find((e) => e.id === active) || entries[0]
  const item = t.items[current.id]
  const hasHuman = (i) => i.flow.flat().some((s) => s[0] === '!')

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    const rows = Array.from(e.currentTarget.querySelectorAll('a.pnf-row'))
    const at = rows.indexOf(document.activeElement)
    if (at < 0) return
    e.preventDefault()
    rows[(at + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length].focus()
  }
  const copy = () => navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true), () => {})

  const caption = (i) => (i.note || hasHuman(i) ? (
    <p className="pnf-note">
      {i.note ? <span>{i.note}</span> : null}
      {hasHuman(i) ? <span className="pnf-key">{t.human}</span> : null}
    </p>
  ) : null)

  const row = (entry) => (
    <li key={entry.id}>
      <Link className="pnf-row pnf-desk" href={entry.href} aria-current={entry.id === active ? 'true' : undefined}
        onMouseEnter={() => setActive(entry.id)} onFocus={() => setActive(entry.id)}>
        <Icon name={entry.id} /><span>{entry.title}</span><kbd aria-hidden="true">↵</kbd>
      </Link>
      {entry.solution ? (
        <>
          <button type="button" className="pnf-row pnf-phone" aria-expanded={open === entry.id} onClick={() => setOpen(open === entry.id ? null : entry.id)}>
            <Icon name={entry.id} /><span>{entry.title}</span>
            <svg className="pnf-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </button>
          {open === entry.id ? (
            <div className="pnf-inline pnf-phone">
              <p>{t.items[entry.id].text}</p>
              <FlowDiagram item={t.items[entry.id]} label={entry.title} vertical />
              {caption(t.items[entry.id])}
              <Link className="pnf-go" href={entry.href}>{t.go} →</Link>
            </div>
          ) : null}
        </>
      ) : (
        <Link className="pnf-row pnf-phone" href={entry.href}><Icon name={entry.id} /><span>{entry.title}</span></Link>
      )}
    </li>
  )

  return (
    <div className="pnf-win">
      <div className="pnf-head">
        <span className="pnf-mark"><Image src="/brand/logo-horizontal.png" alt="PeakNova" width={171} height={36} /></span>
        <p className={serif}>{t.line}</p>
      </div>
      <div className="pnf-body">
        <nav className="pnf-list" aria-label={t.nav} onKeyDown={onKeyDown}>
          <h2>{t.solutions}</h2>
          <ul>{entries.filter((e) => e.solution).map(row)}</ul>
          <ul>{entries.filter((e) => !e.solution).map(row)}</ul>
        </nav>
        <div className="pnf-prev">
          <h2>{current.title}</h2>
          <p className="pnf-text">{item.text}</p>
          <div className="pnf-fig" key={current.id}>
            <FlowDiagram item={item} label={current.title} />
            {caption(item)}
          </div>
        </div>
      </div>
      <div className="pnf-bar">
        <Link className="pnf-cta" href={entries.find((e) => e.id === 'contact').href}>{t.cta}</Link>
        <a className="pnf-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <button type="button" className={`pnf-copy${copied ? ' is-done' : ''}`} onClick={copy} aria-label={copied ? t.copied : t.copy} title={copied ? t.copied : t.copy}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {copied ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" /></>}
          </svg>
          <span className="pnf-sr" aria-live="polite">{copied ? t.copied : ''}</span>
        </button>
        <div className="pnf-hints" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd>{t.move}</span><span><kbd>↵</kbd>{t.open}</span></div>
      </div>
    </div>
  )
}
