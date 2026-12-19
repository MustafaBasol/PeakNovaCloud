import React from 'react'
import Image from 'next/image'
import { THEME_GROUPS, THEME_UI } from '@/libs/themes'

export default function ThemeShowcase({ locale }) {
  const lang = THEME_UI[locale] ? locale : 'en'
  const ui = THEME_UI[lang]
  return (
    <section id="themes" aria-labelledby="themes-title">
      <h2 className="h2 sub" id="themes-title">{ui.heading}</h2>
      <p className="lead">{ui.note}</p>
      {THEME_GROUPS.map((group) => (
        <React.Fragment key={group.id}>
          <h3 className="tgroup">{group.title[lang]}</h3>
          <ul className="themes">
            {group.themes.map((theme) => (
              <li key={theme.id}>
                <a href={theme.url} target="_blank" rel="noopener">
                  <Image src={`/themes/${theme.id}.webp`} alt={`${theme.name}: ${ui.alt}`} width={960} height={600} sizes="(max-width: 760px) 100vw, 380px" />
                  <span className="tbody">
                    <b>{theme.name}</b>
                    <span>{theme.text[lang]}</span>
                    <em>{ui.open} <span aria-hidden="true">↗</span><span className="tsr">({ui.newTab})</span></em>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </React.Fragment>
      ))}
    </section>
  )
}
