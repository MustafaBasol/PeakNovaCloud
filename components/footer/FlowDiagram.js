// Draws one footer flow as SVG, horizontally for wide screens or vertically for phones.
import React from 'react'

const WIDE = { w: 620, h: 216, nodeW: 128, nodeH: 46, gap: 12, font: 13 }
const TALL = { w: 320, nodeW: 98, nodeH: 46, gap: 8, step: 80, font: 12 }

function layout(flow, vertical) {
  const L = vertical ? TALL : WIDE
  const cols = flow.length
  const nodeW = vertical ? L.nodeW : Math.min(L.nodeW, (L.w - (cols - 1) * 34) / cols)
  return flow.map((col, i) => col.map((raw, j) => {
    const kind = raw[0] === '*' ? 'core' : raw[0] === '!' ? 'human' : 'step'
    const lines = (kind === 'step' ? raw : raw.slice(1)).split('|')
    const n = col.length
    const w = vertical && n === 1 ? 150 : nodeW
    const x = vertical
      ? (L.w - n * w - (n - 1) * L.gap) / 2 + j * (w + L.gap)
      : i * ((L.w - nodeW) / Math.max(cols - 1, 1))
    const y = vertical
      ? 34 + i * L.step
      : 104 - (n * L.nodeH + (n - 1) * L.gap) / 2 + j * (L.nodeH + L.gap)
    return { x, y, w, h: L.nodeH, kind, lines }
  }))
}

function link(a, b, vertical) {
  if (vertical) {
    const x1 = a.x + a.w / 2, y1 = a.y + a.h, x2 = b.x + b.w / 2, y2 = b.y, m = (y1 + y2) / 2
    return { d: `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`, head: `M${x2 - 4} ${y2 - 5}L${x2} ${y2}L${x2 + 4} ${y2 - 5}` }
  }
  const x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x, y2 = b.y + b.h / 2, m = (x1 + x2) / 2
  return { d: `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`, head: `M${x2 - 5} ${y2 - 4}L${x2} ${y2}L${x2 - 5} ${y2 + 4}` }
}

export default function FlowDiagram({ item, label, vertical = false }) {
  const L = vertical ? TALL : WIDE
  const cols = layout(item.flow, vertical)
  const links = cols.slice(1).flatMap((col, i) => cols[i].flatMap((a) => col.map((b) => link(a, b, vertical))))
  const height = vertical ? 34 + (cols.length - 1) * L.step + L.nodeH + 12 : L.h
  const side = item.side && { at: cols[item.side[0]], text: item.side[1] }
  const retry = item.retry !== undefined ? cols[item.retry][0] : null

  return (
    <svg className={`pnf-dg${vertical ? ' is-tall' : ''}`} viewBox={`0 0 ${L.w} ${height}`} role="img"
      aria-label={`${label}: ${item.flow.map((c) => c.map((s) => s.replace(/^[*!]/, '').replace('|', ' ').replace('- ', '')).join(', ')).join(' → ')}`} fontSize={L.font}>
      {links.map((l, i) => (
        <g key={i}>
          <path className="ln" d={l.d} />
          <path className="run" d={l.d} />
          <path className="tip" d={l.head} />
        </g>
      ))}
      {side ? (() => {
        const a = side.at[0]
        if (vertical) return <text className="aux" x={L.w / 2} y={14} textAnchor="middle">+ {side.text}</text>
        const cx = a.x + a.w / 2
        return (
          <g>
            <path className="dash" d={`M${cx} ${a.y + a.h}V${a.y + a.h + 30}`} />
            <rect className="src" x={a.x} y={a.y + a.h + 30} width={a.w} height="32" rx="16" />
            <text className="aux" x={cx} y={a.y + a.h + 50} textAnchor="middle">{side.text}</text>
          </g>
        )
      })() : null}
      {retry && !vertical ? (
        <g>
          <path className="dash" d={`M${retry.x + retry.w * 0.72} ${retry.y}c0 -30 -${retry.w * 0.44} -30 -${retry.w * 0.44} 0`} />
          <path className="tip" d={`M${retry.x + retry.w * 0.28 - 4} ${retry.y - 6}l4 6l4 -6`} />
          <text className="aux" x={retry.x + retry.w / 2} y={retry.y - 30} textAnchor="middle">↻</text>
        </g>
      ) : null}
      {cols.flat().map((n, i) => (
        <g key={i} className={`nd ${n.kind}`}>
          <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="10" />
          {n.lines.map((t, k) => (
            <text key={k} x={n.x + n.w / 2} y={n.y + n.h / 2 + 4.5 + (k - (n.lines.length - 1) / 2) * (L.font + 2)} textAnchor="middle">{t}</text>
          ))}
        </g>
      ))}
    </svg>
  )
}
