import Link from 'next/link'
import { getLocale } from 'next-intl/server'
import CookieSettingsButton from '@/components/analytics/CookieSettingsButton'
import Footer from '@/components/footer/Footer'
import '@/components/sf-projects/sf-projects.css'
import { gaId } from '@/libs/analytics'
import { formatDate } from '@/libs/blogUi'
import { COMPANY, kvkkFor } from '@/libs/kvkk'
import { POLICY_UPDATED, policyFor } from '@/libs/policy'
import { staticSeo } from '@/libs/seo'

export async function generateMetadata({ params }) {
  const { locale } = await params
  return staticSeo(locale, 'policy', '/policy')
}

export default async function PrivacyPolicy() {
  const locale = await getLocale()
  const t = policyFor(locale)
  const { cookies } = t
  const analytics = Boolean(gaId())
  const rows = analytics ? [...cookies.necessary, ...cookies.ga] : cookies.necessary

  return (
    <main>
      <div className="pj">
        <div className="legal legal-doc">
          <h1>{t.title}</h1>
          <p className="legal-date">{t.updated}: {formatDate(POLICY_UPDATED, locale)}</p>
          <p>{t.intro}</p>

          <h2>{t.share[0]}</h2>
          <p>{t.share[1]}</p>
          <p>{t.share[2]} <Link href={`/${locale}/kvkk`}>{kvkkFor(locale).title}</Link></p>

          <h2 id="cerezler">{cookies.title}</h2>
          <p>{analytics ? cookies.withGa : cookies.without}</p>
          <table>
            <thead><tr>{cookies.heads.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>{row.map((cell, i) => <td key={cookies.heads[i]} data-head={cookies.heads[i]}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
          <p>{cookies.security} {cookies.manage}</p>
          {analytics ? <p><CookieSettingsButton locale={locale} className="btn" /></p> : null}

          {t.rest.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}

          <h2>{t.contact[0]}</h2>
          <p>{t.contact[1]} <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
        </div>
        <div style={{ height: 80 }} />
      </div>
      <Footer />
    </main>
  )
}
