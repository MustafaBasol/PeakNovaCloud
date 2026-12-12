import React from 'react'
import Link from 'next/link'
import { Strip } from './SfShared'

export default function SfCard({ ui, item, locale, className = '' }) {
  return (
    <Link href={`/${locale}/projects/${item.slug}`} className={`sfcard ${className}`}>
      <Strip steps={item.steps} />
      <div className="body">
        <div className="meta">
          <span className={item.kind === 'sample' ? 'tag' : 'ktag'}>{ui.kinds[item.kind]}</span>
          <span>{item.sector}</span>
        </div>
        <b>{item.title}</b>
        <p>{item.summary}</p>
        <div className="est">
          <strong>{item.highlight[0]}</strong>
          <span>{item.highlight[1]}</span>
        </div>
        <div className="clouds">
          {item.tags.map((x) => <span key={x} className="area">{x}</span>)}
          {item.clouds.map((x) => <span key={x}>{x}</span>)}
        </div>
        <span className="more">{ui.read}  →</span>
      </div>
    </Link>
  )
}
