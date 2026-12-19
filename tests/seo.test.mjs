import { test } from 'node:test'
import assert from 'node:assert/strict'
import { LOCALES, excerpt, staticSeo, withSeo } from '../libs/seo.js'
import { SOLUTION_SLUGS, getSolution } from '../libs/solutions.js'
import { THEME_GROUPS, THEME_UI } from '../libs/themes.js'
import { existsSync } from 'node:fs'

test('each language is canonical for itself and lists the others', () => {
  const m = withSeo('tr', '/about', { title: 't', description: 'd' })
  assert.equal(m.alternates.canonical, 'https://www.peaknovas.com/tr/about')
  assert.equal(m.alternates.languages.de, 'https://www.peaknovas.com/de/about')
  assert.equal(m.alternates.languages['x-default'], 'https://www.peaknovas.com/en/about')
})

test('pages without their own text point to English', () => {
  const m = withSeo('fr', '/x', { title: 't', description: 'd' }, { langs: ['en', 'tr'] })
  assert.equal(m.alternates.canonical, 'https://www.peaknovas.com/en/x')
  assert.deepEqual(Object.keys(m.alternates.languages).sort(), ['en', 'tr', 'x-default'])
})

test('every solution page has text in all four languages', () => {
  for (const slug of SOLUTION_SLUGS) for (const locale of LOCALES) {
    const page = getSolution(locale, slug)
    assert.equal(page.cards.length, 4, `${locale} ${slug}`)
    assert.equal(page.faq.length, 3, `${locale} ${slug}`)
    assert.ok(staticSeo(locale, 'about', '/about').title)
  }
  assert.equal(getSolution('en', 'nope'), null)
})

test('excerpt cuts on a word', () => {
  assert.equal(excerpt('one two three', 9), 'one two…')
  assert.equal(excerpt('short'), 'short')
})

test('every theme has text in all four languages, an image and an https demo', () => {
  for (const locale of LOCALES) assert.ok(THEME_UI[locale]?.heading, locale)
  for (const group of THEME_GROUPS) for (const theme of group.themes) {
    for (const locale of LOCALES) assert.ok(group.title[locale] && theme.text[locale], `${theme.id} ${locale}`)
    assert.ok(existsSync(new URL(`../public/themes/${theme.id}.webp`, import.meta.url)), theme.id)
    const url = new URL(theme.url)
    assert.equal(url.protocol, 'https:')
    assert.ok(url.hostname.endsWith(group.id === 'clinic' ? '.noramedi.com' : '.peaknovas.com'), theme.url)
  }
})
