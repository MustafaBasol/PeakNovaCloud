import { getLocale } from 'next-intl/server'
import Footer from '@/components/footer/Footer'
import ContactForm from '@/components/sf-pages/ContactForm'
import '@/components/sf-projects/sf-projects.css'
import { getPage } from '@/libs/serverData'
import { kvkkFor } from '@/libs/kvkk'
import { staticSeo } from '@/libs/seo'

const COPY = {
  tr: { root: 'İletişim', title: ['Projenizi ', 'anlatın', '.'], message: 'Neyi çözmek istiyorsunuz?', send: 'Gönder', sending: 'Gönderiliyor…', sent: 'Mesajınız ulaştı. Size dönüş yapacağız.', failed: 'Mesaj gönderilemedi. Bize doğrudan yazın:', subject: 'Proje görüşmesi', direct: 'E-postayla yazmak isterseniz' },
  en: { root: 'Contact', title: ['Tell us about your ', 'project', '.'], message: 'What do you want to solve?', send: 'Send', sending: 'Sending…', sent: 'Your message has arrived. We will get back to you.', failed: 'The message could not be sent. Write to us directly:', subject: 'Project enquiry', direct: 'Prefer email?' },
  fr: { root: 'Contact', title: ['Parlez-nous de votre ', 'projet', '.'], message: 'Que voulez-vous résoudre ?', send: 'Envoyer', sending: 'Envoi…', sent: 'Votre message est arrivé. Nous vous répondrons.', failed: 'Le message n’a pas pu être envoyé. Écrivez-nous directement :', subject: 'Demande de projet', direct: 'Plutôt par e-mail ?' },
  de: { root: 'Kontakt', title: ['Erzählen Sie von Ihrem ', 'Projekt', '.'], message: 'Was möchten Sie lösen?', send: 'Senden', sending: 'Wird gesendet…', sent: 'Ihre Nachricht ist angekommen. Wir melden uns.', failed: 'Die Nachricht konnte nicht gesendet werden. Schreiben Sie uns direkt:', subject: 'Projektanfrage', direct: 'Lieber per E-Mail?' },
}

export async function generateMetadata() {
  const locale = await getLocale()
  return staticSeo(locale, 'contact', '/contact')
}

export default async function ContactPage() {
  const locale = await getLocale()
  const copy = COPY[locale] || COPY.en
  const intro = (await getPage(locale, 'home')).data.find((item) => item.section === 'home-contact')

  return (
    <main>
      <div className="pj">
        <section className="top" aria-labelledby="contact-title">
          <nav className="crumb" aria-label="Breadcrumb"><span>{copy.root}</span></nav>
          <div className="split">
            <div className="intro">
              <p className="kick"><b />{copy.root}</p>
              <h1 className="h2" id="contact-title">{copy.title[0]}<em>{copy.title[1]}</em>{copy.title[2]}</h1>
              {intro?.description ? <p className="lead">{intro.description}</p> : null}
              <p className="direct">{copy.direct}<a className="tlink" href="mailto:info@peaknovas.com">info@peaknovas.com</a></p>
            </div>
            <ContactForm copy={copy} notice={kvkkFor(locale).form} noticeHref={`/${locale}/kvkk`} />
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
