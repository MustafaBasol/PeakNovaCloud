import React from 'react'
import Link from 'next/link'
import { getLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import Footer from '@/components/footer/Footer'
import SingleBlogContent from '@/components/singleBlog-page/SingleBlogContent'
import BlogCards from '@/components/sf-blog/BlogCards'
import { Cta } from '@/components/sf-projects/SfShared'
import { getBlog, getBlogs } from '@/libs/serverData'
import { getSfProjects } from '@/libs/sfProjects'
import { blogUi, formatDate, readingMinutes } from '@/libs/blogUi'
import { sanitizeBlogContent } from '@/libs/blogContent'
import { publicSrc } from '@/libs/imageSrc'
import { getEntityId } from '@/libs/entityId'
import JsonLd from '@/components/seo/JsonLd'
import { SITE_URL, pageUrl, withSeo } from '@/libs/seo'

export async function generateMetadata({ params }) {
  const { locale, slug } = await params
  const post = (await getBlog(locale, slug)).data
  if (!post) return { title: 'PeakNova' }
  const seo = post.seo && typeof post.seo === 'object' ? post.seo : {}
  const title = seo.metaTitle || post.title
  const description = seo.metaDescription || post.summary
  const image = post.coverImage ? publicSrc(post.coverImage) : undefined
  const meta = withSeo(locale, `/blogs/${slug}`, { title, description, keywords: seo.metaKeywords || undefined }, {
    type: 'article',
    image: image?.startsWith('/') ? `${SITE_URL}${image}` : image,
  })
  // Each language has its own slugs, so a post names no alternates.
  return { ...meta, alternates: { canonical: meta.alternates.canonical } }
}

export default async function BlogPage({ params }) {
  const locale = await getLocale()
  const { slug } = await params
  const post = (await getBlog(locale, slug)).data
  if (!post) notFound()

  const ui = blogUi(locale)
  const { ui: ctaUi } = getSfProjects(locale)
  const others = (await getBlogs(locale)).data.filter((b) => getEntityId(b) !== getEntityId(post)).slice(0, 3)
  const cover = publicSrc(post.coverImage)
  const blocks = sanitizeBlogContent(post.content)

  return (
    <div>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.summary,
        datePublished: post.createdAt,
        dateModified: post.updatedAt || post.createdAt,
        inLanguage: locale,
        mainEntityOfPage: pageUrl(locale, `/blogs/${slug}`),
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
      }} />
      <div className="pj">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href={`/${locale}/blogs`}>{ui.root}</Link><span aria-hidden="true">/</span><span>{post.title}</span>
        </nav>
        <article className="article" style={{ marginTop: 32 }}>
          <div className="col">
            <p className="kick"><b />{ui.kicker}</p>
            <h1 className="h2">{post.title}</h1>
            <p className="lead">{post.summary}</p>
            <div className="byline">
              <span>{ui.byline}</span><span aria-hidden="true">·</span>
              <span>{formatDate(post.createdAt, locale)}</span><span aria-hidden="true">·</span>
              <span>{readingMinutes(blocks)} {ui.min}</span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {cover ? <img className="hero" src={cover} alt={post.title} /> : null}
            <div>
              {blocks.map((block, index) => <SingleBlogContent key={index} blog={block} />)}
            </div>
          </div>
        </article>
        {others.length ? (
          <section className="related" aria-label={ui.related}>
            <div className="wrap">
              <h2>{ui.related}</h2>
            </div>
            <BlogCards posts={others} ui={ui} locale={locale} />
          </section>
        ) : null}
        <Cta ui={ctaUi} locale={locale} />
      </div>
      <Footer />
    </div>
  )
}
