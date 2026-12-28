import "./globals.css";
import "./sis.css";
import "./sis-header.css";
import "./sis-404.css";
import "./sis-patterns.css";
import "./sis-motion.css";
import "./sis-tech.css";
import "./sis-corporate.css";
import Header from "../../components/header/Header";
import { InnerHeader } from "../../components/sis-home/components/InnerHeader";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { headers } from 'next/headers';
import { Montserrat } from 'next/font/google';
import { notFound } from 'next/navigation';
import { routing } from '../../i18n/routing';
import Analytics from '../../components/analytics/Analytics';
import { gaId } from '../../libs/analytics';
import JsonLd from '../../components/seo/JsonLd';
import { organizationLd } from '../../libs/seo';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
});

export default async function RootLayout({ children, params }) {
  const { locale } = await params;

  if (!routing.locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages();
  const analyticsId = gaId();
  const pathname = (await headers()).get('x-pn-path') || '';
  const isHome = /^\/(en|fr|de|tr)\/?$/.test(pathname);
  // Unknown URLs render the 404 page, which draws its own header; only known
  // sections still use the legacy header.
  const section = pathname.split('/').filter(Boolean)[1] || '';
  const hasLegacyHeader = ['admin', 'dashboard'].includes(section);
  const hasSiteHeader = ['about', 'blogs', 'contact', 'policy', 'kvkk', 'projects'].includes(section)
    || /^\/(en|fr|de|tr)\/solutions\/(salesforce-crm|ai-agents|ai-solutions|automation|custom-software|integrations|websites)\/?$/.test(pathname);
  // The language switcher keeps the visitor on the same solution page.
  const localeSection = section === 'solutions' ? pathname.split('/').filter(Boolean).slice(1).join('/') : section;

  return (
    <html lang={locale} className={montserrat.variable} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`font-site md:!overflow-y-scroll overflow-x-hidden smooth-scrool bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors`}>
        <JsonLd data={organizationLd(locale)} />
        <NextIntlClientProvider messages={messages}>
          {!isHome && hasLegacyHeader ? <div className="pn-legacy-header"><Header locale={locale} /></div> : null}
          {hasSiteHeader ? <InnerHeader locale={locale} section={localeSection} /> : null}
          {children}
          {analyticsId ? <Analytics id={analyticsId} locale={locale} /> : null}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
