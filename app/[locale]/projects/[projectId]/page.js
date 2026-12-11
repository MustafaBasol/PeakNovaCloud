import React from 'react'
import { notFound } from 'next/navigation'
import { getLocale } from 'next-intl/server'
import Footer from '@/components/footer/Footer'
import SfCaseDetail from '@/components/sf-projects/SfCaseDetail'
import { Cta, sfFontClass } from '@/components/sf-projects/SfShared'
import { getSfProjects } from '@/libs/sfProjects'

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
      <div className={`pj ${sfFontClass}`}>
        <SfCaseDetail ui={ui} item={item} locale={locale} />
        <Cta ui={ui} locale={locale} />
      </div>
      <Footer color="var(--white)" />
    </div>
  )
}
