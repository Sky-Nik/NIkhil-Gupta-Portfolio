"use client";
import { useRef, useState } from "react";
import { SKILL_FAMILIES, SKILLS } from "@/lib/data";
import { useInView } from "@/lib/hooks";
import { SectionHead } from "@/components/ui/SectionHead";
import { TechLogo, brandColor, isBrand } from "@/components/ui/TechLogo";

export function Skills() {
  const grid = useRef<HTMLDivElement>(null);
  const shown = useInView(grid, { threshold: 0.15 });
  const [fam, setFam] = useState<string | null>(null);
  const [cur, setCur] = useState(SKILLS[2]);
  const [pop, setPop] = useState(0);

  const pick = (s: typeof cur) => { if (s.n !== cur.n) { setCur(s); setPop((p) => p + 1); } };

  return (
    <section id="skills" className="sec sk" aria-labelledby="skills-h">
      <style>{`
        .sk-chips{display:flex;flex-wrap:wrap;gap:8px;margin:36px 0 28px}
        .sk-chip{height:36px;padding:0 16px;border-radius:99px;font-size:14px;box-shadow:inset 0 0 0 1px var(--line);background:var(--card);transition:background .3s var(--ease),color .3s var(--ease)}
        .sk-chip[aria-pressed=true]{background:var(--accent);color:var(--on-ink)}
        .sk-body{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:24px;align-items:start}
        .sk-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:8px}
        .sk-t{aspect-ratio:1/1.08;background:var(--card);border-radius:14px;box-shadow:inset 0 0 0 1px var(--line);padding:9px 10px;display:flex;flex-direction:column;text-align:left;opacity:0;transform:scale(.85) translateY(10px);transition:opacity .6s var(--ease),transform .6s var(--ease),box-shadow .3s,background .3s;transition-delay:var(--d)}
        .sk-grid.on .sk-t{opacity:1;transform:none}
        .sk-grid.on .sk-t.dim{opacity:.22}
        .sk-t:hover,.sk-t:focus-visible,.sk-t.cur{box-shadow:inset 0 0 0 1.5px var(--accent),0 12px 24px -12px rgba(0,0,0,.3);transition-delay:0s}
        .sk-n{font:500 10px var(--f-mono),monospace;color:var(--faint)}
        .sk-s{font-size:clamp(20px,2.4vw,32px);font-weight:700;letter-spacing:-.04em;line-height:1;margin-top:auto}
        .sk-nm{font-size:11px;line-height:1.2;margin-top:4px;color:var(--ink-2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .sk-f{font:500 8.5px var(--f-mono),monospace;text-transform:uppercase;color:var(--faint);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .sk-ins{position:sticky;top:96px;padding:28px;min-height:440px;display:flex;flex-direction:column}
        .sk-logo{height:190px;display:grid;place-items:center;position:relative;color:var(--ink)}
        .sk-logo::before{content:"";position:absolute;width:160px;height:160px;border-radius:50%;background:var(--glow);opacity:.14;filter:blur(30px)}
        .sk-logo>*{position:relative;animation:sk-pop .6s var(--ease)}
        @keyframes sk-pop{from{transform:scale(.6) rotate(-8deg);opacity:0}}
        .sk-ins h3{font-size:28px;letter-spacing:-.04em;line-height:1.05;margin-top:14px}
        .sk-ins ul{margin-top:14px;display:grid;gap:6px}
        .sk-ins li{font-size:14px;padding:8px 12px;border-radius:10px;background:var(--paper)}
        @media (max-width:960px){.sk-body{grid-template-columns:1fr}.sk-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.sk-ins{position:static;min-height:0}}
      `}</style>
      <div className="wrap">
        <SectionHead n="02" label="Skills" title="The periodic table of my" accent="stack." id="skills-h" />
        <div className="sk-chips" role="group" aria-label="Filter skills by family">
          <button className="sk-chip" aria-pressed={fam === null} onClick={() => setFam(null)}>All</button>
          {SKILL_FAMILIES.map((f) => <button key={f} className="sk-chip" aria-pressed={fam === f} onClick={() => setFam(f)}>{f}</button>)}
        </div>
        <div className="sk-body">
          <div className={`sk-grid${shown ? " on" : ""}`} ref={grid}>
            {SKILLS.map((s, i) => (
              <button
                key={s.n}
                className={`sk-t${fam && s.family !== fam ? " dim" : ""}${cur.n === s.n ? " cur" : ""}`}
                style={{ "--d": `${(Math.floor(i / 8) + (i % 8)) * 40}ms` } as React.CSSProperties}
                onMouseEnter={() => pick(s)} onFocus={() => pick(s)} onClick={() => pick(s)}
                aria-label={`${s.name}, ${s.family}`}
              >
                <span className="sk-n">{String(s.n).padStart(2, "0")}</span>
                <span className="sk-s">{s.sym}</span>
                <span className="sk-nm">{s.name}</span>
                <span className="sk-f">{s.family}</span>
              </button>
            ))}
          </div>
          <aside className="card sk-ins" aria-live="polite">
            <p className="mono">Inspector · {String(cur.n).padStart(2, "0")}</p>
            <div className="sk-logo" style={{ "--glow": brandColor(cur.logo) } as React.CSSProperties}>
              <TechLogo key={pop} name={cur.logo} size={isBrand(cur.logo) ? 150 : 120} />
            </div>
            <h3>{cur.name}</h3>
            <p className="mono" style={{ marginTop: 6 }}>{cur.family}</p>
            {cur.projects.length > 0 && (
              <ul aria-label="Used in">{cur.projects.map((p) => <li key={p}>{p}</li>)}</ul>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
