import React from 'react'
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

export default async function ProjectPage() {
  const locale = await getLocale()
  const { ui, items, filters } = getSfProjects(locale)

  return (
    <div>
      <div className={`pj ${sfFontClass}`}>
        <section className="top" aria-labelledby="pj-title">
          <nav className="crumb" aria-label="Breadcrumb"><a href={`/${locale}/projects`}>{ui.crumbRoot}</a><span aria-hidden="true">/</span><span>{ui.crumbCurrent}</span></nav>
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
          <SfProjectsList ui={ui} items={items} filters={filters} locale={locale} />
        </section>
        <Cta ui={ui} locale={locale} />
      </div>
      <Footer color="var(--white)" />
    </div>
  )
}
