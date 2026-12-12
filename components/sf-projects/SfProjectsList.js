'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { Strip } from './SfShared'
import Mascot from './Mascot'

export default function SfProjectsList({ ui, items, filters, area, locale }) {
  const [active, setActive] = useState('all')
  const [picks, setPicks] = useState(0)
  const pick = (id) => { setActive(id); setPicks(picks + 1) }
  const inArea = area === 'all' ? items : items.filter((i) => i.areas.includes(area))
  const shown = inArea.filter((i) => active === 'all' || i.filters.includes(active))

  return (
    <>
      {area === 'salesforce' ? (
        <div className="filters" role="group" aria-label={ui.filterLabel}>
          {filters.map((f) => (
            <button key={f.id} type="button" className="fb" aria-pressed={f.id === active} onClick={() => pick(f.id)}>
              {f.label}<sup>{f.count}</sup>
            </button>
          ))}
          <Mascot snap={picks ? (picks % 2 ? 'a' : 'b') : ''} />
        </div>
      ) : null}
      <section className="gridsec" aria-label={ui.listLabel} style={{ marginTop: 40 }}>
        <div className="wrap cards">
          {shown.map((c) => (
            <Link key={c.slug} href={`/${locale}/projects/${c.slug}`} className={`sfcard${c.featured && shown.length > 1 && active === 'all' ? ' sffeat' : ''}`}>
              <Strip steps={c.steps} />
              <div className="body">
                <div className="meta">
                  <span className={c.kind === 'sample' ? 'tag' : 'ktag'}>{ui.kinds[c.kind]}</span>
                  <span>{c.sector}</span>
                </div>
                <b>{c.title}</b>
                <p>{c.summary}</p>
                <div className="clouds">{c.clouds.map((x) => <span key={x}>{x}</span>)}</div>
                <span className="more">{ui.read}  →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
