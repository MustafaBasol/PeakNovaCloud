import { SiteHeader } from "./SiteHeader";
import { fragmentMono, instrumentSans, newsreader } from "./fonts";
import { headerFor, localizeHeader } from "../content/header";
import { homeFor, localizeHome } from "../content/home";

/** Approved "Cam kapsül" header for every public page that does not draw its own. */
export function InnerHeader({ locale, section }: { locale: string; section: string }) {
  return (
    <div className={`pn-page pn-inner-header ${newsreader.variable} ${instrumentSans.variable} ${fragmentMono.variable}`}>
      <SiteHeader
        content={localizeHome(homeFor(locale), locale)}
        header={localizeHeader(headerFor(locale), locale)}
        homeHref={`/${locale}/`}
        locale={locale}
        localeSection={section === "solutions" ? "solutions/salesforce-crm" : section}
      />
      <span id="main" />
    </div>
  );
}
