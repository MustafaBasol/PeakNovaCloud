import type { CorporateContent } from "../content/corporate";
import { RANGE_FAR, RANGE_FRONT, RANGE_LEADERS, RANGE_LIT, RANGE_MID } from "../data/productRange";
import { SiteGallery } from "./SiteGallery";
import { SolutionPicker } from "./SolutionPicker";

type Props = { copy: CorporateContent; locale: string; contactLabel: string };

/** Our own badge drawing. ISO's logo and the ministry seal may not be reused, so neither appears. */
function CertMark({ mark }: { mark: [string, string] }) {
  return (
    <svg width={76} height={76} viewBox="0 0 76 76" aria-hidden="true" focusable="false">
      <circle cx={38} cy={38} r={36.5} fill="none" stroke="#1558A5" strokeWidth={1.5} />
      <circle cx={38} cy={38} r={31} fill="#1558A5" />
      <path d="M17 51 L29 41 L34 45 L42 37 L50 45 L54 42 L60 50 A31 31 0 0 1 17 51 Z" transform="translate(0 6)" fill="#2A6FC2" />
      <text x={38} y={33} textAnchor="middle" fontSize={11} fontWeight={600} fill="#fff">{mark[0]}</text>
      <text x={38} y={47} textAnchor="middle" fontSize={13.5} fontWeight={600} fill="#fff">{mark[1]}</text>
    </svg>
  );
}

/** Corporate home page: products, custom work, websites, client work, company, contact. */
export function CorporateHome({ copy, locale, contactLabel }: Props) {
  const to = (href: string) => (href.startsWith("https://") ? href : `/${locale}${href}`);
  const contact = to("/contact");
  const { products, solutions, work, company } = copy;
  return (
    <main id="main" className="pnc">
      <section className="pnc-hero" aria-labelledby="pnc-title">
        <div className="pnc-wrap pnc-hero__top">
          <h1 id="pnc-title" className="pn-serif">{copy.title}</h1>
          <div className="pnc-hero__side">
            <p>{copy.lead}</p>
            <div className="pnc-actions">
              <a className="pnc-btn" href={contact}>{contactLabel}</a>
              <a className="pnc-link" href="#products">{copy.seeProducts}</a>
            </div>
            <a className="pnc-link pnc-link--quiet" href="#certificates">{copy.certLink}</a>
          </div>
        </div>
        <ul className="pnc-peaks">
          {products.items.map((p) => (
            <li key={p.name}><a href="#products"><strong className="pn-serif">{p.name}</strong><span>{p.audience}</span></a></li>
          ))}
        </ul>
        <svg className="pnc-range" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path fill="#E8EEF6" d={RANGE_FAR} />
          <path fill="#B3C3D8" d={RANGE_MID} />
          <path fill="#1558A5" d={RANGE_FRONT} />
          <path fill="#2A6FC2" d={RANGE_LIT} />
          <path className="pnc-range__leaders" d={RANGE_LEADERS} />
        </svg>
      </section>

      <section id="products" className="pnc-products" aria-labelledby="pnc-products">
        <div className="pnc-wrap">
          <div className="pnc-head">
            <h2 id="pnc-products" className="pnc-h2 pn-serif">{products.title}</h2>
            <p>{products.lead}</p>
          </div>
          <ul>
            {products.items.map((p) => (
              <li key={p.name}>
                <h3 className="pn-serif">{p.name}</h3>
                <p>{p.text}</p>
                <div>
                  <span>{p.features}</span>
                  {p.href && p.link ? <a className="pnc-link" href={to(p.href)}>{p.link}</a> : <strong>{p.status}</strong>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pnc-wrap pnc-pad" aria-labelledby="pnc-solutions">
        <div className="pnc-head">
          <h2 id="pnc-solutions" className="pnc-h2 pn-serif">{solutions.title}</h2>
          <p>{solutions.lead}</p>
        </div>
        <SolutionPicker solutions={solutions} locale={locale} />
      </section>

      <section className="pnc-sites" aria-labelledby="pnc-sites">
        <div className="pnc-wrap pnc-pad"><SiteGallery sites={copy.sites} locale={locale} /></div>
      </section>

      <section className="pnc-wrap pnc-pad" aria-labelledby="pnc-work">
        <h2 id="pnc-work" className="pnc-h2 pn-serif">{work.title}</h2>
        <div className="pnc-work">
          {work.items.map((w) => (
            <article key={w.slug}>
              <span>{w.sector}</span>
              <h3 className="pn-serif">{w.title}</h3>
              <p>{w.text}</p>
              <a className="pnc-link" href={to(`/projects/${w.slug}`)}>{w.link}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="pnc-wrap pnc-company" aria-labelledby="pnc-company">
        <div className="pnc-company__grid">
          <div>
            <h2 id="pnc-company" className="pnc-h2 pn-serif">{company.title}</h2>
            <p className="pnc-company__lead">{company.lead}</p>
          </div>
          <dl>
            {company.points.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}
          </dl>
        </div>
        <ul id="certificates" className="pnc-certs" aria-label={company.certsLabel}>
          {company.certs.map((c) => (
            <li key={c.name}><CertMark mark={c.mark} /><span><strong>{c.name}</strong>{c.text}</span></li>
          ))}
        </ul>
      </section>

      <section className="pnc-cta" aria-labelledby="pnc-cta">
        <div className="pnc-wrap">
          <h2 id="pnc-cta" className="pn-serif">{copy.cta}</h2>
          <a className="pnc-btn pnc-btn--light" href={contact}>{contactLabel}</a>
        </div>
      </section>
    </main>
  );
}
