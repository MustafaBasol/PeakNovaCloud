import React from 'react'
import Link from 'next/link'
import { SvgIcon, Strip } from './SfShared'

function Architecture({ arch, label }) {
  return (
    <svg className="arch" viewBox="0 0 760 330" role="img" aria-label={label}>
      <g fill="none" stroke="#7391B6" strokeWidth="1.6" strokeDasharray="5 5">
        {arch.paths.map((d) => <path key={d} className="fl" d={d} />)}
      </g>
      {arch.pills.map((p) => (
        <g key={p.label}>
          <rect x="10" y={p.y} width="136" height="36" rx="18" fill="#0B2347" />
          <circle cx="28" cy={p.y + 18} r="12" fill="rgba(255,255,255,0.14)" />
          <SvgIcon name={p.icon} x={21} y={p.y + 11} size={14} strokeWidth={2} />
          <text x="48" y={p.y + 23} fontSize="13" fontWeight="500" fill="#FFFFFF">{p.label}</text>
        </g>
      ))}
      {arch.boxes.map((b) => (
        <g key={b.title}>
          <rect x={b.x} y={b.y} width={b.w} height="52" rx="13" fill="#FFFFFF" stroke={b.accent ? '#BBA43F' : '#CCDCEF'} strokeWidth={b.accent ? 1.6 : 1.2} />
          <rect x={b.x + 10} y={b.y + 11} width="30" height="30" rx="9" fill={b.color} />
          <SvgIcon name={b.icon} x={b.x + 16} y={b.y + 17} size={18} strokeWidth={1.9} />
          <text x={b.x + 50} y={b.y + 22} fontSize="11" fontWeight="600" fill="#43536B">{b.sub}</text>
          <text x={b.x + 50} y={b.y + 39} fontSize="13.5" fontWeight="600" fill="#0B2347">{b.title}</text>
        </g>
      ))}
      <g transform={`translate(${arch.diamond.x} ${arch.diamond.y})`}>
        <rect x="-28" y="-28" width="56" height="56" rx="10" transform="rotate(45)" fill="#FFFFFF" stroke="#BBA43F" strokeWidth="1.6" />
        <text y="-2" fontSize="11" fontWeight="600" fill="#0B2347" textAnchor="middle">{arch.diamond.l1}</text>
        <text y="12" fontSize="11" fontWeight="600" fill="#0B2347" textAnchor="middle">{arch.diamond.l2}</text>
      </g>
    </svg>
  )
}

export default function SfCaseDetail({ ui, item, locale }) {
  const meta = [
    [ui.meta.kind, ui.kinds[item.kind]],
    [ui.meta.sector, item.sector],
    [ui.meta.sf, item.salesforce],
    [ui.meta.integ, item.integration],
    [ui.meta.duration, item.duration],
  ]
  return (
    <>
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href={`/${locale}/projects`}>{ui.crumbRoot}</Link><span aria-hidden="true">/</span><span>{ui.crumbCurrent}</span>
      </nav>
      <section className="case" aria-labelledby="pj-case" style={{ paddingTop: 72 }}>
        <div className="wrap">
          <div className="chd">
            <p className="kick"><b />{ui.caseKicker}</p>
            <span className={item.kind === 'sample' ? 'tag' : 'ktag'} style={{ alignSelf: 'flex-start' }}>{ui.kinds[item.kind]}</span>
            <h1 className="h2" id="pj-case">{item.hero[0]}<em>{item.hero[1]}</em>{item.hero[2]}</h1>
            <p className="lead">{item.lead || item.summary}</p>
          </div>
          <div className="cgrid">
            <dl className="cmeta">
              {meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <div className="cbody">
              {item.problem && <div className="blk"><h3>{ui.problem}</h3><p>{item.problem}</p></div>}
              <div className="blk"><h3>{ui.approach}</h3><p>{item.approach}</p></div>
              <div className="blk">
                <h3>{ui.arch}</h3>
                {item.arch
                  ? <Architecture arch={item.arch} label={item.archLabel} />
                  : <div style={{ border: '1px solid #E3E9F1', borderRadius: 22, overflow: 'hidden' }}><Strip steps={item.steps} /></div>}
              </div>
              <div className="blk">
                <h3>{ui.result}</h3>
                <div className="mets">
                  {item.metrics.map(([k, v]) => <div className="met" key={k}><span>{k}</span><b>{v}</b></div>)}
                </div>
                <p className="note">{item.note}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
