"use client";

import { useId, useState } from "react";
import type { CorporateContent } from "../content/corporate";

/** List of solution types; the panel shows the chosen one. The first is server-rendered. */
export function SolutionPicker({ solutions, locale }: { solutions: CorporateContent["solutions"]; locale: string }) {
  const [at, setAt] = useState(0);
  const panel = useId();
  const cur = solutions.items[at];
  return (
    <div className="pnc-pick">
      <div className="pnc-pick__list" role="group" aria-label={solutions.groupLabel}>
        {solutions.items.map((s, i) => (
          <button key={s.name} type="button" aria-pressed={i === at} aria-controls={panel} onClick={() => setAt(i)}>{s.name}</button>
        ))}
      </div>
      <div className="pnc-pick__panel" id={panel} aria-live="polite">
        <h3 className="pn-serif">{cur.head}</h3>
        <p>{cur.text}</p>
        <ul>{cur.list.map((l) => <li key={l}>{l}</li>)}</ul>
        <a className="pnc-link" href={`/${locale}${cur.href}`}>{solutions.link}</a>
      </div>
    </div>
  );
}
