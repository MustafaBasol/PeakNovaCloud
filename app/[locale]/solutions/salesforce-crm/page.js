import Footer from '@/components/footer/Footer'
import SalesforceSolution from '@/components/sf-solution/SalesforceSolution'

export async function generateMetadata({ params }) {
  const { locale } = await params
  return {
    title: locale === 'tr' ? 'Salesforce ve CRM | PeakNova' : 'Salesforce and CRM | PeakNova',
    description: locale === 'tr'
      ? 'Salesforce organizasyonunuzu Data 360, Flow, Agentforce ve entegrasyonla akışlarla çalışan bir sisteme dönüştürüyoruz.'
      : 'We turn Salesforce into a system that runs on flows, with Data 360, Flow, Agentforce and integration.',
  }
}

export default async function SalesforceCrmPage({ params }) {
  const { locale } = await params
  return (
    <div>
      <SalesforceSolution locale={locale} />
      <Footer color="var(--white)" />
    </div>
  )
}
