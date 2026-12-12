import { getLocale } from 'next-intl/server'
import Footer from '@/components/footer/Footer'
import { Cta } from '@/components/sf-projects/SfShared'
import { getAboutData, getPage } from '@/libs/serverData'
import { getSfProjects } from '@/libs/sfProjects'
import { staticSeo } from '@/libs/seo'

export async function generateMetadata({ params }) {
  const { locale } = await params
  return staticSeo(locale, 'about', '/about')
}

export default async function AboutPage() {
  const locale = await getLocale()
  const sections = (await getPage(locale, 'about')).data
  const hero = sections.find((item) => item.section === 'about-hero')
  const team = sections.find((item) => item.section === 'about-team')
  const values = (await getAboutData(locale)).data
  const root = { tr: 'Hakkımızda', fr: 'À propos', de: 'Über uns' }[locale] || 'About'
  const { ui } = getSfProjects(locale)

  return (
    <main>
      <div className="pj">
        <section className="top" aria-labelledby="about-title">
          <nav className="crumb" aria-label="Breadcrumb"><span>{root}</span></nav>
          <div className="intro wide-intro">
            <p className="kick"><b />{root}</p>
            <h1 className="h2" id="about-title">{hero?.title || root}</h1>
            {hero?.description ? <p className="lead">{hero.description}</p> : null}
          </div>
          {values.length ? (
            <div className="wrap tiles three">
              {values.map((item) => (
                <article key={item.title}><b>{item.title}</b><p>{item.description}</p></article>
              ))}
            </div>
          ) : null}
          {team?.cards?.length ? (
            <div className="wrap">
              <h2 className="h2 sub">{team.title}</h2>
              <p className="lead">{team.description}</p>
              <div className="tiles three">
                {team.cards.map((card, index) => (
                  <article key={card.title}><span>{String(index + 1).padStart(2, '0')}</span><b>{card.title}</b><p>{card.description}</p></article>
                ))}
              </div>
            </div>
          ) : null}
        </section>
        <Cta ui={ui} locale={locale} />
      </div>
      <Footer color="var(--white)" />
    </main>
  )
}
