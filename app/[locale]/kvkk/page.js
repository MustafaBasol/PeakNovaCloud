import Link from 'next/link'
import { getLocale } from 'next-intl/server'
import Footer from '@/components/footer/Footer'
import '@/components/sf-projects/sf-projects.css'
import { formatDate } from '@/libs/blogUi'
import { COMPANY, UPDATED, kvkkFor } from '@/libs/kvkk'
import { withSeo } from '@/libs/seo'

export async function generateMetadata({ params }) {
  const { locale } = await params
  const t = kvkkFor(locale)
  return withSeo(locale, '/kvkk', { title: `${t.title} | PeakNova`, description: t.intro })
}

export default async function KvkkPage() {
  const locale = await getLocale()
  const t = kvkkFor(locale)
  const { controller, processing } = t
  return (
    <main>
      <div className="pj">
        <div className="legal legal-doc">
          <h1>{t.title}</h1>
          <p className="legal-date">{t.updated}: {formatDate(UPDATED, locale)}</p>
          <p>{t.intro}</p>

          <h2>{controller.title}</h2>
          <p>{controller.text}</p>
          <p>
            <strong>{COMPANY.name}</strong><br />
            {controller.address}: {COMPANY.address}<br />
            {controller.email}: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </p>

          <h2>{processing.title}</h2>
          <table>
            <thead><tr>{processing.heads.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {processing.rows.map((row) => (
                <tr key={row[0]}>{row.map((cell, i) => <td key={processing.heads[i]} data-head={processing.heads[i]}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
          <p>{processing.note}</p>

          {t.sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              {s.body.map((p) => <p key={p}>{p}</p>)}
              {s.list ? <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul> : null}
              {s.after?.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}
          <p><Link href={`/${locale}/policy`}>{{ tr: 'Gizlilik Politikası', fr: 'Politique de confidentialité', de: 'Datenschutzerklärung' }[locale] || 'Privacy Policy'}</Link></p>
        </div>
        <div style={{ height: 80 }} />
      </div>
      <Footer />
    </main>
  )
}
