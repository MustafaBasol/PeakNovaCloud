import React from 'react'
import { getLocale } from 'next-intl/server'
import Footer from '@/components/footer/Footer'
import SectionNav from '@/components/sf-projects/SectionNav'
import SfCard from '@/components/sf-projects/SfCard'
import { Cta, sfFontClass } from '@/components/sf-projects/SfShared'
import { staticSeo } from '@/libs/seo'
import { getSfProjects } from '@/libs/sfProjects'

const ONE = { tr: 'çalışma', en: 'case', fr: 'réalisation', de: 'Projekt' }

export async function generateMetadata({ params }) {
  const { locale } = await params
  return staticSeo(locale, 'projects', '/projects')
}

export default async function ProjectPage() {
  const locale = await getLocale()
  const { ui, sections } = getSfProjects(locale)

  return (
    <div>
      <div className={`pj ${sfFontClass}`}>
        <section className="top" aria-labelledby="pj-title">
          <nav className="crumb" aria-label="Breadcrumb"><span>{ui.crumbRoot}</span></nav>
          <div className="thead">
            <p className="kick"><b />{ui.kicker}</p>
            <h1 id="pj-title">{ui.titleA}<em>{ui.titleEm}</em>{ui.titleB}</h1>
            <p className="lead">{ui.lead}</p>
            <div className="kinds">
              <span className="k-client">{ui.kinds.client}</span>
              <span className="k-own">{ui.kinds.own}</span>
              <span className="k-sample">{ui.kinds.sample}</span>
              <span>{ui.kindsNote}</span>
            </div>
          </div>
        </section>
        <SectionNav label={ui.sectionsLabel} sections={sections.map((s) => ({ id: s.id, label: s.label, count: s.items.length }))} />
        {sections.map((s, n) => (
          <section key={s.id} className="ch" id={`b-${s.id}`} aria-labelledby={`h-${s.id}`}>
            <div className="wrap">
              <header className="shd">
                <p className="kick"><b />{ui.section} 0{n + 1} · {s.items.length} {s.items.length === 1 ? ONE[locale] || ONE.en : ui.count}</p>
                <h2 className="h2" id={`h-${s.id}`}>{s.title[0]}<em>{s.title[1]}</em>{s.title[2]}</h2>
                <div className="sdesc"><p className="lead">{s.lead}</p></div>
              </header>
              <div className={s.items.length > 1 ? 'pair' : undefined}>
                {s.items.map((c) => (
                  <SfCard key={c.slug} ui={ui} item={c} locale={locale} className={s.items.length > 1 ? '' : s.id === 'automation' ? 'solo right' : 'solo left'} />
                ))}
              </div>
            </div>
          </section>
        ))}
        <Cta ui={ui} locale={locale} />
      </div>
      <Footer color="var(--white)" />
    </div>
  )
}
