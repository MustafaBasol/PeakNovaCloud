import Footer from '@/components/footer/Footer'
import SalesforceSolution from '@/components/sf-solution/SalesforceSolution'
import JsonLd from '@/components/seo/JsonLd'
import { SITE_URL, pageUrl, staticSeo } from '@/libs/seo'

export async function generateMetadata({ params }) {
  const { locale } = await params
  return staticSeo(locale, 'salesforce', '/solutions/salesforce-crm')
}

export default async function SalesforceCrmPage({ params }) {
  const { locale } = await params
  return (
    <div>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: locale === 'tr' ? 'Salesforce danışmanlığı' : 'Salesforce consulting',
        name: locale === 'tr' ? 'Salesforce ve CRM' : 'Salesforce and CRM',
        url: pageUrl(locale, '/solutions/salesforce-crm'),
        provider: { '@id': `${SITE_URL}/#organization` },
      }} />
      <SalesforceSolution locale={locale} />
      <Footer color="var(--white)" />
    </div>
  )
}
