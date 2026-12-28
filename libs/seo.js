// Canonical URL, language alternates and social tags for public pages, plus structured data.
export const SITE_URL = 'https://www.peaknovas.com'
export const LOCALES = ['en', 'fr', 'de', 'tr']
const OG_LOCALE = { en: 'en_US', fr: 'fr_FR', de: 'de_DE', tr: 'tr_TR' }

export const pageUrl = (locale, path = '') => `${SITE_URL}/${locale}${path}`

// `langs` lists the languages that have their own text; others point their canonical to English.
export function withSeo(locale, path, meta, { langs = LOCALES, type = 'website', image } = {}) {
  const url = pageUrl(langs.includes(locale) ? locale : 'en', path)
  const title = meta.title
  const description = meta.description
  const images = [image || `${SITE_URL}/logo.png`]
  return {
    ...meta,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(langs.map((l) => [l, pageUrl(l, path)])), 'x-default': pageUrl('en', path) },
    },
    openGraph: { type, url, title, description, siteName: 'PeakNova', locale: OG_LOCALE[locale] || OG_LOCALE.en, images },
    twitter: { card: 'summary', title, description, images },
  }
}

// Search text of the fixed pages; one message across the site: AI, automation, software and Salesforce.
const PAGES = {
  policy: {
    tr: { title: 'Gizlilik Politikası | PeakNova', description: 'PeakNova sitesinde hangi bilgilerin toplandığı, nasıl kullanıldığı ve çerez tercihleriniz.' },
    en: { title: 'Privacy Policy | PeakNova', description: 'What information the PeakNova website collects, how it is used and your cookie choices.' },
    fr: { title: 'Politique de confidentialité | PeakNova', description: 'Les informations collectées par le site PeakNova, leur utilisation et vos choix de cookies.' },
    de: { title: 'Datenschutzerklärung | PeakNova', description: 'Welche Daten die PeakNova-Website erhebt, wie sie genutzt werden und Ihre Cookie-Einstellungen.' },
  },
  projects: {
    tr: { title: 'Çalışmalar: Salesforce, AI Ajanı ve Otomasyon Projeleri | PeakNova', description: 'Salesforce CRM, Agentforce AI ajanları, süreç otomasyonu ve özel yazılım çalışmalarımız. Her vaka sorunu, yaklaşımı ve mimarisiyle anlatılır.' },
    en: { title: 'Work: Salesforce, AI Agent and Automation Projects | PeakNova', description: 'Our Salesforce CRM, Agentforce AI agent, process automation and custom software work. Each case explains the problem, approach and architecture.' },
    fr: { title: 'Réalisations : Salesforce, agents IA et automatisation | PeakNova', description: 'Nos réalisations Salesforce CRM, agents IA Agentforce, automatisation et logiciel sur mesure : problème, approche et architecture.' },
    de: { title: 'Referenzen: Salesforce, KI-Agenten und Automatisierung | PeakNova', description: 'Unsere Arbeiten zu Salesforce CRM, Agentforce-KI-Agenten, Automatisierung und Individualsoftware: Problem, Vorgehen und Architektur.' },
  },
  salesforce: {
    tr: { title: 'Salesforce Danışmanlığı, Kurulumu ve Entegrasyonu | PeakNova', description: 'Salesforce kurulumu ve toparlama, Flow otomasyonu, Agentforce AI ajanları, Data 360 ve entegrasyon. CRM’i ekiplerin gerçekten kullandığı bir sisteme dönüştürüyoruz.' },
    en: { title: 'Salesforce Consulting, Implementation and Integration | PeakNova', description: 'Salesforce implementation and clean-up, Flow automation, Agentforce AI agents, Data 360 and integration. We turn your CRM into a system teams actually use.' },
    fr: { title: 'Conseil, mise en place et intégration Salesforce | PeakNova', description: 'Mise en place Salesforce, automatisation Flow, agents Agentforce, Data 360 et intégration : un CRM que les équipes utilisent vraiment.' },
    de: { title: 'Salesforce-Beratung, Einführung und Integration | PeakNova', description: 'Salesforce-Einführung, Flow-Automatisierung, Agentforce-Agenten, Data 360 und Integration: ein CRM, das Teams wirklich nutzen.' },
  },
  contact: {
    tr: { title: 'İletişim: AI, Otomasyon ve Salesforce Projenizi Anlatın | PeakNova', description: 'AI ajanı, süreç otomasyonu, özel yazılım veya Salesforce ihtiyacınızı anlatın. Size net bir sonraki adımla dönelim.' },
    en: { title: 'Contact: Tell Us About Your AI, Automation or Salesforce Project | PeakNova', description: 'Tell us what you need: AI agents, process automation, custom software or Salesforce. We will come back with a clear next step.' },
    fr: { title: 'Contact : votre projet IA, automatisation ou Salesforce | PeakNova', description: 'Décrivez votre besoin : agents IA, automatisation, logiciel sur mesure ou Salesforce. Nous reviendrons avec une prochaine étape claire.' },
    de: { title: 'Kontakt: Ihr KI-, Automatisierungs- oder Salesforce-Projekt | PeakNova', description: 'Beschreiben Sie Ihren Bedarf: KI-Agenten, Automatisierung, Individualsoftware oder Salesforce. Wir melden uns mit einem klaren nächsten Schritt.' },
  },
  about: {
    tr: { title: 'PeakNova Hakkında | AI, Otomasyon, Yazılım ve Salesforce Ekibi', description: 'PeakNova; AI ajanları, süreç otomasyonu, özel yazılım ve Salesforce çözümlerini işinizin gerçekte nasıl çalıştığına göre kurar.' },
    en: { title: 'About PeakNova | AI, Automation, Software and Salesforce', description: 'PeakNova builds AI agents, process automation, custom software and Salesforce solutions around how your business actually works.' },
    fr: { title: 'À propos de PeakNova | IA, automatisation, logiciel et Salesforce', description: 'PeakNova crée agents IA, automatisations, logiciels sur mesure et solutions Salesforce selon votre façon de travailler.' },
    de: { title: 'Über PeakNova | KI, Automatisierung, Software und Salesforce', description: 'PeakNova baut KI-Agenten, Automatisierungen, Individualsoftware und Salesforce-Lösungen passend zu Ihrer Arbeitsweise.' },
  },
  blogs: {
    tr: { title: 'Blog: AI, Otomasyon ve Salesforce Yazıları | PeakNova', description: 'AI ajanları, süreç otomasyonu, entegrasyon, veri ve Salesforce üzerine pratik yazılar.' },
    en: { title: 'Blog: AI, Automation and Salesforce Articles | PeakNova', description: 'Practical articles on AI agents, process automation, integration, data and Salesforce.' },
    fr: { title: 'Blog : IA, automatisation et Salesforce | PeakNova', description: 'Articles pratiques sur les agents IA, l’automatisation, l’intégration, les données et Salesforce.' },
    de: { title: 'Blog: KI, Automatisierung und Salesforce | PeakNova', description: 'Praxisartikel zu KI-Agenten, Automatisierung, Integration, Daten und Salesforce.' },
  },
}

export function staticSeo(locale, page, path) {
  return withSeo(locale, path, PAGES[page][locale] || PAGES[page].en)
}

export function excerpt(text, max = 160) {
  const clean = (text || '').replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, clean.lastIndexOf(' ', max - 1))}…`
}

export function organizationLd(locale) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'PeakNova',
        legalName: 'Peaknova Yazılım ve Bilgi Teknolojileri Ticaret Limited Şirketi',
        address: { '@type': 'PostalAddress', streetAddress: 'Fikirtepe Mah. Rüzgar Sk. A1 Blok No: 44 A İç Kapı No: 18', addressLocality: 'Kadıköy', addressRegion: 'İstanbul', addressCountry: 'TR' },
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        email: 'info@peaknovas.com',
        knowsAbout: ['Mobile app development', 'Accounting software', 'Website development', 'AI agents', 'Process automation', 'Custom software development', 'SaaS', 'Salesforce', 'CRM integration', 'Agentforce', 'Data integration'],
      },
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'PeakNova', url: SITE_URL, inLanguage: locale, publisher: { '@id': `${SITE_URL}/#organization` } },
    ],
  }
}
