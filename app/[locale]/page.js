import Footer from "@/components/footer/Footer";
import { HomePage } from "@/components/sis-home/components/HomePage";
import { headerFor, localizeHeader } from "@/components/sis-home/content/header";
import { corporateFor } from "@/components/sis-home/content/corporate";
import { homeFor, localizeHome } from "@/components/sis-home/content/home";
import { withSeo } from "@/libs/seo";
import { fragmentMono, instrumentSans, newsreader } from "@/components/sis-home/components/fonts";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const content = homeFor(locale);
  return withSeo(locale, "", { title: content.metaTitle, description: corporateFor(locale).lead });
}

export default async function Home({ params }) {
  const { locale } = await params;
  return (
    <div className={`${newsreader.variable} ${instrumentSans.variable} ${fragmentMono.variable}`}>
      <HomePage content={localizeHome(homeFor(locale), locale)} header={localizeHeader(headerFor(locale), locale)} homeHref={`/${locale}/`} locale={locale} />
      <Footer />
    </div>
  );
}
