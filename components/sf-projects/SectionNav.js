'use client'
import React, { useEffect, useState } from 'react'

// Sticky anchor menu that underlines the section currently being read.
export default function SectionNav({ label, sections }) {
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const mark = () => {
      let at = ''
      sections.forEach((s) => {
        const el = document.getElementById(`b-${s.id}`)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) at = s.id
      })
      setCurrent(at)
    }
    window.addEventListener('scroll', mark, { passive: true })
    const frame = requestAnimationFrame(mark)
    return () => {
      window.removeEventListener('scroll', mark)
      cancelAnimationFrame(frame)
    }
  }, [sections])

  return (
    <nav className="areas" aria-label={label}>
      {sections.map((s) => (
        <a key={s.id} href={`#b-${s.id}`} aria-current={s.id === current ? 'true' : undefined}>
          {s.label}<sup>{s.count}</sup>
        </a>
      ))}
    </nav>
  )
}
