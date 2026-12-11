import React from 'react'
import Link from 'next/link'
import { publicSrc } from '@/libs/imageSrc'
import { getEntityId } from '@/libs/entityId'
import { formatDate, readingMinutes } from '@/libs/blogUi'

export default function BlogCards({ posts, ui, locale, featureFirst = false }) {
  return (
    <div className="wrap cards">
      {posts.map((post, i) => {
        const cover = publicSrc(post.coverImage)
        return (
          <Link
            key={getEntityId(post)}
            href={`/${locale}/blogs/${post.slug}`}
            className={`sfcard${featureFirst && i === 0 ? ' sffeat' : ''}`}
          >
            <div className="sfcover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {cover ? <img src={cover} alt="" loading="lazy" /> : null}
            </div>
            <div className="body">
              <div className="meta">
                <span>{formatDate(post.createdAt, locale)}</span>
                <span>{readingMinutes(post.content)} {ui.min}</span>
              </div>
              <b>{post.title}</b>
              <p>{post.summary}</p>
              <span className="more">{ui.read}  →</span>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
