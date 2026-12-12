import React from 'react'
import { notFound } from 'next/navigation'
import { getLocale } from 'next-intl/server'
import Footer from '@/components/footer/Footer'
import SfCaseDetail from '@/components/sf-projects/SfCaseDetail'
import { Cta, sfFontClass } from '@/components/sf-projects/SfShared'
import { getSfProjects } from '@/libs/sfProjects'
import JsonLd from '@/components/seo/JsonLd'
import { excerpt, pageUrl, withSeo } from '@/libs/seo'

export async function generateMetadata({ params }) {
  const { locale, projectId } = await params
  const item = getSfProjects(locale).items.find((i) => i.slug === projectId)
  if (!item) return {}
  const meta = { title: `${item.title} | PeakNova`, description: excerpt(item.summary) }
  return withSeo(locale, `/projects/${projectId}`, meta, { type: 'article' })
}

export default async function SingleProjectPage({ params }) {
  const { projectId } = await params
  const locale = await getLocale()
  const { ui, items } = getSfProjects(locale)
  const item = items.find((i) => i.slug === projectId)

  if (!item) {
    notFound()
  }

  return (
    <div>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [[ui.crumbRoot, '/projects'], [item.title, `/projects/${item.slug}`]].map(([name, path], i) => (
          { '@type': 'ListItem', position: i + 1, name, item: pageUrl(locale, path) }
        )),
      }} />
      <div className={`pj ${sfFontClass}`}>
        <SfCaseDetail ui={ui} item={item} locale={locale} />
        <Cta ui={ui} locale={locale} />
      </div>
      <Footer color="var(--white)" />
    </div>
  )
}
