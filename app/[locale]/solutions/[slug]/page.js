import React from 'react'
import { notFound } from 'next/navigation'
import Footer from '@/components/footer/Footer'
import SfCard from '@/components/sf-projects/SfCard'
import ThemeShowcase from '@/components/sf-projects/ThemeShowcase'
import { Cta } from '@/components/sf-projects/SfShared'
import JsonLd from '@/components/seo/JsonLd'
import { getSfProjects } from '@/libs/sfProjects'
import { getSolution } from '@/libs/solutions'
import { SITE_URL, pageUrl, withSeo } from '@/libs/seo'

export async function generateMetadata({ params }) {
  const { locale, slug } = await params
  const page = getSolution(locale, slug)
  if (!page) return {}
  return withSeo(locale, `/solutions/${slug}`, { title: page.metaTitle, description: page.description })
}

export default async function SolutionPage({ params }) {
  const { locale, slug } = await params
  const page = getSolution(locale, slug)
  if (!page) notFound()
  const { ui: workUi, items } = getSfProjects(locale)
  const related = page.related.map((id) => items.find((i) => i.slug === id))
  const url = pageUrl(locale, `/solutions/${slug}`)

  return (
    <main>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Service', name: page.metaTitle.split(' | ')[0], description: page.description, url, provider: { '@id': `${SITE_URL}/#organization` } },
          { '@type': 'FAQPage', mainEntity: page.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
        ],
      }} />
      <div className="pj">
        <section className="top" aria-labelledby="sol-title">
          <nav className="crumb" aria-label="Breadcrumb"><span>{page.ui.crumb}</span></nav>
          <div className="intro wide-intro">
            <p className="kick"><b />{page.ui.crumb}</p>
            <h1 className="h2" id="sol-title">{page.title[0]}<em>{page.title[1]}</em>{page.title[2]}</h1>
            <p className="lead">{page.lead}</p>
            <a className="btn" href={`/${locale}/contact`} style={{ alignSelf: 'flex-start' }}>{page.ui.cta}</a>
          </div>
          <div className="wrap">
            <h2 className="h2 sub">{page.ui.build}</h2>
            <div className="tiles two">
              {page.cards.map(([title, text]) => <article key={title}><b>{title}</b><p>{text}</p></article>)}
            </div>
            <h2 className="h2 sub">{page.ui.how}</h2>
            <div className="tiles four">
              {page.ui.steps.map(([title, text], i) => <article key={title}><span>{`0${i + 1}`}</span><b>{title}</b><p>{text}</p></article>)}
            </div>
            {slug === 'websites' ? <ThemeShowcase locale={locale} /> : (
              <>
                <h2 className="h2 sub">{page.ui.work}</h2>
                <div className="cards">
                  {related.map((item) => <SfCard key={item.slug} ui={workUi} item={item} locale={locale} />)}
                </div>
              </>
            )}
            <h2 className="h2 sub">{page.ui.faq}</h2>
            <div className="faq">
              {page.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </div>
        </section>
        <Cta ui={workUi} locale={locale} />
      </div>
      <Footer />
    </main>
  )
}
