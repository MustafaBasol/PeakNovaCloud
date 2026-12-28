import { corporateFor } from "../content/corporate";
import type { HeaderContent } from "../content/header.tr";
import type { HomeContent } from "../content/home.tr";
import { CorporateHome } from "./CorporateHome";
import { SiteHeader } from "./SiteHeader";

type Props = { content: HomeContent; header: HeaderContent; homeHref: string; locale: string };

export function HomePage({ content, header, homeHref, locale }: Props) {
  return (
    <div className="pn-page">
      <SiteHeader content={content} header={header} homeHref={homeHref} locale={locale} />
      <CorporateHome copy={corporateFor(locale)} locale={locale} contactLabel={content.contactLabel} />
    </div>
  );
}
