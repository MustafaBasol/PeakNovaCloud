"use client";

import Image from "next/image";
import { useState } from "react";
import { THEME_GROUPS, THEME_UI } from "@/libs/themes";
import type { CorporateContent } from "../content/corporate";

/** Three demos per sector, first one large. */
const PICKS: Record<string, string[]> = {
  clinic: ["klinik-prestij", "klinik-zarafet", "klinik-uyum"],
  construction: ["yapi-signature", "yapi-mimari", "yapi-dinamik"],
};
type Lang = keyof typeof THEME_UI;

export function SiteGallery({ sites, locale }: { sites: CorporateContent["sites"]; locale: string }) {
  const lang = (locale in THEME_UI ? locale : "en") as Lang;
  const ui = THEME_UI[lang];
  const [sector, setSector] = useState(THEME_GROUPS[0].id);
  const group = THEME_GROUPS.find((g) => g.id === sector) ?? THEME_GROUPS[0];
  const themes = PICKS[group.id].flatMap((id) => group.themes.filter((t) => t.id === id));
  return (
    <>
      <div className="pnc-head">
        <div>
          <h2 id="pnc-sites" className="pnc-h2 pn-serif">{sites.title}</h2>
          <p>{sites.lead}</p>
        </div>
        <div className="pnc-toggle" role="group" aria-label={sites.groupLabel}>
          {THEME_GROUPS.map((g) => (
            <button key={g.id} type="button" aria-pressed={g.id === sector} onClick={() => setSector(g.id)}>{g.title[lang]}</button>
          ))}
        </div>
      </div>
      <ul className="pnc-gallery">
        {themes.map((t, i) => (
          <li key={t.id}>
            <a href={t.url} target="_blank" rel="noopener">
              <Image src={`/themes/${t.id}.webp`} alt={`${t.name}: ${ui.alt}`} width={960} height={600}
                sizes={i === 0 ? "(max-width: 900px) 100vw, 800px" : "(max-width: 900px) 100vw, 400px"} />
              <span>{t.name}<span className="pnc-sr"> ({ui.newTab})</span></span>
            </a>
          </li>
        ))}
      </ul>
      <p className="pnc-note">{ui.note} <a className="pnc-link" href={`/${locale}/solutions/websites`}>{sites.all}</a></p>
    </>
  );
}
