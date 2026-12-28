import { getBlogs } from '@/libs/serverData'
import { getSfProjects } from '@/libs/sfProjects'
import { LOCALES, pageUrl } from '@/libs/seo'
import { SOLUTION_SLUGS } from '@/libs/solutions'

// Blog posts come from the database, so the list is built per request.
export const dynamic = 'force-dynamic'

const entries = (path, langs) => langs.map((l) => ({
  url: pageUrl(l, path),
  alternates: { languages: Object.fromEntries(langs.map((x) => [x, pageUrl(x, path)])) },
}))

export default async function sitemap() {
  const fixed = ['', '/about', '/blogs', '/policy', '/kvkk', '/projects', '/contact', '/solutions/salesforce-crm', ...SOLUTION_SLUGS.map((s) => `/solutions/${s}`)]
  const cases = getSfProjects('en').items.map((c) => `/projects/${c.slug}`)
  const posts = (await Promise.all(LOCALES.map(async (l) => (await getBlogs(l)).data
    .filter((p) => p.slug)
    .map((p) => ({ url: pageUrl(l, `/blogs/${p.slug}`), lastModified: p.updatedAt || p.createdAt }))))).flat()

  return [...[...fixed, ...cases].flatMap((p) => entries(p, LOCALES)), ...posts]
}
