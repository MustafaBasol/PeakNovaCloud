
import { getLocale, getTranslations } from 'next-intl/server';
import CookieSettingsButton from '@/components/analytics/CookieSettingsButton';
import { gaId } from '@/libs/analytics';
import { staticSeo } from '@/libs/seo';
import Footer from '@/components/footer/Footer';
import '@/components/sf-projects/sf-projects.css';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return staticSeo(locale, 'policy', '/policy');
}

export default async function PrivacyPolicy() {
  const t = await getTranslations('PrivacyPolicy');
  const locale = await getLocale();
  const analytics = Boolean(gaId());

  return (
    <div className="pj">
    <div className="legal">
      <h1 className="text-3xl font-bold mb-4">{t('title')}</h1>
      <p className="text-sm mb-6">{t('lastUpdated')}</p>
      <p className="mb-4">{t('description')}</p>
      
      <h2 className="text-2xl font-semibold mt-6 mb-4">{t('interpretationTitle')}</h2>
      <h3 className="text-xl font-semibold mt-4 mb-2">{t('interpretationSubtitle')}</h3>
      <p className="mb-4">{t('interpretationText')}</p>
      
      <h3 className="text-xl font-semibold mt-4 mb-2">{t('definitionsTitle')}</h3>
      <p className="mb-2">{t('definitionsIntro')}</p>
      <ul className="list-disc list-inside mb-6">
        <li className="mb-2">
          <strong>{t('accountTitle')}</strong> {t('accountText')}
        </li>
        <li className="mb-2">
          <strong>{t('affiliateTitle')}</strong> {t('affiliateText')}
        </li>
        <li className="mb-2">
          <strong>{t('companyTitle')}</strong> {t('companyText')}
        </li>
        <li className="mb-2">
          <strong>{t('cookiesTitle')}</strong> {t('cookiesText')}
        </li>
        <li className="mb-2">
          <strong>{t('countryTitle')}</strong> {t('countryText')}
        </li>
        <li className="mb-2">
          <strong>{t('deviceTitle')}</strong> {t('deviceText')}
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-4">{t('dataCollectionTitle')}</h2>
      <h3 className="text-xl font-semibold mt-4 mb-2">{t('dataTypesTitle')}</h3>
      <h4 className="text-lg font-semibold mt-2 mb-2">{t('personalDataTitle')}</h4>
      <p className="mb-4">{t('personalDataText')}</p>
      <ul className="list-disc list-inside mb-6">
        <li>{t('email')}</li>
        <li>{t('phone')}</li>
        <li>{t('usageData')}</li>
      </ul>

      <h2 id="cerezler" className="text-2xl font-semibold mt-6 mb-4">{t('trackingTitle')}</h2>
      <p className="mb-4">{t(analytics ? 'trackingTextAnalytics' : 'trackingText')}</p>
      <ul className="list-disc list-inside mb-6">
        <li>
          <strong>{t('cookieLangLabel')}</strong> {t('cookieLang')}
        </li>
        <li>
          <strong>{t('cookieAdminLabel')}</strong> {t('cookieAdmin')}
        </li>
        {analytics ? (
          <>
            <li>
              <strong>{t('cookieGaLabel')}</strong> {t('cookieGa')}
            </li>
            <li>
              <strong>{t('cookieConsentLabel')}</strong> {t('cookieConsent')}
            </li>
          </>
        ) : null}
      </ul>
      <p className="mb-4">{t('cookiesTypes')}</p>
      {analytics ? <p className="mb-4"><CookieSettingsButton locale={locale} className="btn" /></p> : null}
      <h2 className="text-2xl font-semibold mt-6 mb-4">{t('useOfDataTitle')}</h2>
      <p className="mb-4">{t('useOfDataText')}</p>
      <ul className="list-disc list-inside mb-6">
        <li>{t('provideService')}</li>
        <li>{t('manageAccount')}</li>
        <li>{t('contactYou')}</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-4">{t('contactUsTitle')}</h2>
      <p>{t('contactUsText')}</p>
      <ul className="list-disc list-inside mt-4">
        <li>
          {t('emailLabel')}: 
          <a href="mailto:info@peaknovas.com" className="hover:underline">
            info@peaknovas.com
          </a>
        </li>
      </ul>
    </div>
    <div style={{ height: 80 }} />
    </div>
  );
}