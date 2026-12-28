import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { sanitizeBlogContent } from '../libs/blogContent.js'

const { BLOGS } = createRequire(import.meta.url)('../prisma/content.js')

test('every seeded post keeps a readable body after sanitizing', () => {
  for (const posts of Object.values(BLOGS)) for (const post of posts) {
    const html = sanitizeBlogContent(post.content).map((b) => b.html).join('')
    assert.ok(html.replace(/<[^>]*>/g, '').length > 200, post.slug)
    assert.match(html, /<h2>/, post.slug)
  }
})

test('Turkish post bodies use only allowed tags', () => {
  for (const post of BLOGS.tr) {
    const tags = (html) => (html.match(/<[a-z0-9]+/g) || []).length
    assert.equal(tags(sanitizeBlogContent(post.content)[0].html), tags(post.content[0].html), post.slug)
  }
})

test('plain text blocks are escaped and joined', () => {
  assert.deepEqual(sanitizeBlogContent([{ type: 'heading', text: 'a<b' }, { type: 'paragraph', text: 'c & d' }, { type: 'nope' }]),
    [{ type: 'html', html: '<h2>a&lt;b</h2><p>c &amp; d</p>' }])
})
