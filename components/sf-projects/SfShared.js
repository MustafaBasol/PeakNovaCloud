import React from 'react'
import './sf-projects.css'

export const sfFontClass = ''

const ICONS = {
  bolt: <path d="M13 3 L5 14 H11 L10 21 L19 9 H13 Z" />,
  agent: <><circle cx="12" cy="9" r="4" /><path d="M5 20 C6 15.5 18 15.5 19 20" /><path d="M12 2 V4" /></>,
  data: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6 V18 C5 19.7 8 21 12 21 C16 21 19 19.7 19 18 V6" /><path d="M5 12 C5 13.7 8 15 12 15 C16 15 19 13.7 19 12" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2 V5 M12 19 V22 M2 12 H5 M19 12 H22 M4.9 4.9 L7 7 M17 17 L19.1 19.1 M4.9 19.1 L7 17 M17 7 L19.1 4.9" /></>,
  person: <><circle cx="12" cy="8" r="4" /><path d="M4 21 C5 16 19 16 20 21" /></>,
  chat: <path d="M4 5 H20 V16 H9 L5 20 V16 H4 Z" />,
  shield: <path d="M12 3 L20 6 V12 C20 16.5 16.5 20 12 21 C7.5 20 4 16.5 4 12 V6 Z" />,
  check: <path d="M5 12 L10 17 L19 7" />,
  link: <><path d="M10 14 L14 10" /><path d="M8 11 L5.5 13.5 A3.5 3.5 0 0 0 10.5 18.5 L13 16" /><path d="M16 13 L18.5 10.5 A3.5 3.5 0 0 0 13.5 5.5 L11 8" /></>,
  flag: <><path d="M5 21 V4" /><path d="M5 4 H17 L14.5 8 L17 12 H5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7 L12 13 L21 7" /></>,
  doc: <><path d="M6 3 H14 L19 8 V21 H6 Z" /><path d="M14 3 V8 H19" /><path d="M9 13 H16 M9 17 H14" /></>,
  folder: <path d="M3 6 H9 L11 8 H21 V19 H3 Z" />,
  users: <><circle cx="9" cy="9" r="3.5" /><path d="M2.5 20 C3.5 15.5 14.5 15.5 15.5 20" /><circle cx="17" cy="8" r="2.5" /><path d="M17 13.5 C19.5 13.5 21.5 15.5 21.5 18" /></>,
  gauge: <><path d="M4 17 A8 8 0 1 1 20 17" /><path d="M12 17 L16 10" /></>,
  form: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8 H16 M8 12 H16 M8 16 H12" /></>,
  cloud: <path d="M7 18 H17.5 A3.5 3.5 0 0 0 17 11 A5 5 0 0 0 7.2 10.2 A4 4 0 0 0 7 18 Z" />,
}

export function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>
  )
}

export function SvgIcon({ name, x, y, size, strokeWidth }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  )
}

export function Strip({ steps }) {
  return (
    <div className={`strip n${steps.length}`} aria-hidden="true">
      <i className="tk" />
      {steps.map((s, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="ln" />}
          <span className="st">
            <span className="dot" style={{ background: s.color }}><Icon name={s.icon} /></span>
            <em>{s.label}</em>
          </span>
        </React.Fragment>
      ))}
    </div>
  )
}

export function Cta({ ui, locale }) {
  return (
    <section className="pcta" style={{ padding: '112px 40px 128px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="#BBA43F" /></svg>
      <h2 className="h2" style={{ maxWidth: 820, fontSize: 'clamp(36px,6vw,60px)', textWrap: 'balance' }}>
        {ui.ctaA}<em>{ui.ctaEm}</em>{ui.ctaB}
      </h2>
      <p className="lead">{ui.ctaLead}</p>
      <a className="btn" href={`/${locale}/contact`} style={{ marginTop: 8 }}>{ui.ctaBtn}</a>
    </section>
  )
}
