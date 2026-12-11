import React from 'react'
import { getLocale } from 'next-intl/server'
import Footer from '@/components/footer/Footer'
import CookieAccepter from '@/components/CookieAccepter'
import BlogCards from '@/components/sf-blog/BlogCards'
import { Cta } from '@/components/sf-projects/SfShared'
import { getBlogs, getPageMetadata } from '@/libs/serverData'
import { getSfProjects } from '@/libs/sfProjects'
import { blogUi } from '@/libs/blogUi'

export async function generateMetadata({ params }) {
  const { locale } = await params
  return getPageMetadata(locale, 'blogs')
}

export default async function Blog() {
  const locale = await getLocale()
  const ui = blogUi(locale)
  const { ui: ctaUi } = getSfProjects(locale)
  const posts = (await getBlogs(locale)).data

  return (
    <div>
      <div className="pj">
        <section className="top" aria-labelledby="blog-title">
          <nav className="crumb" aria-label="Breadcrumb"><span>{ui.root}</span></nav>
          <div className="thead">
            <p className="kick"><b />{ui.kicker}</p>
            <h1 id="blog-title">{ui.titleA}<em>{ui.titleEm}</em>{ui.titleB}</h1>
            <p className="lead">{ui.lead}</p>
          </div>
          <section className="gridsec" style={{ marginTop: 48 }}>
            {posts.length ? <BlogCards posts={posts} ui={ui} locale={locale} featureFirst /> : <p className="sfempty">{ui.empty}</p>}
          </section>
        </section>
        <Cta ui={ctaUi} locale={locale} />
      </div>
      <CookieAccepter locale={locale} />
      <Footer color="var(--white)" />
    </div>
  )
}
