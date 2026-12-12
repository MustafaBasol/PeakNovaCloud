import React from 'react'
import Link from 'next/link'
import { getLocale } from 'next-intl/server'
import Footer from '@/components/footer/Footer'
import SfProjectsList from '@/components/sf-projects/SfProjectsList'
import { Cta, sfFontClass } from '@/components/sf-projects/SfShared'
import { getPageMetadata } from '@/libs/serverData'
import { getSfProjects } from '@/libs/sfProjects'

export async function generateMetadata({ params }) {
  const { locale } = await params
  return getPageMetadata(locale, 'home')
}

export default async function ProjectPage({ searchParams }) {
  const locale = await getLocale()
  const { area: wanted } = await searchParams
  const { ui, items, filters, areas, area } = getSfProjects(locale, wanted)

  return (
    <div>
      <div className={`pj ${sfFontClass}`}>
        <section className="top" aria-labelledby="pj-title">
          <nav className="crumb" aria-label="Breadcrumb"><a href={`/${locale}/projects`}>{ui.crumbRoot}</a>{ui.crumbCurrent ? <><span aria-hidden="true">/</span><span>{ui.crumbCurrent}</span></> : null}</nav>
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
          <nav className="areas" aria-label={ui.filterLabel}>
            {areas.map((a) => (
              <Link key={a.id} href={a.id === 'all' ? `/${locale}/projects` : `/${locale}/projects?area=${a.id}`} scroll={false} aria-current={a.id === area ? 'page' : undefined}>
                {a.label}<sup>{a.count}</sup>
              </Link>
            ))}
          </nav>
          <SfProjectsList key={area} ui={ui} items={items} filters={filters} area={area} locale={locale} />
        </section>
        <Cta ui={ui} locale={locale} />
      </div>
      <Footer color="var(--white)" />
    </div>
  )
}
