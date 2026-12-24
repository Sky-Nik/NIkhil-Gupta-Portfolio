"use client";
import Link from "next/link";
import { useState } from "react";
import { PROJECTS, type Project } from "@/lib/data";
import { SectionHead } from "@/components/ui/SectionHead";
import { TechLogo } from "@/components/ui/TechLogo";
import { ProjectLogo } from "@/components/ui/ProjectLogo";

// Grayscale illustrative mini-UIs — not screenshots.
function MiniUI({ kind }: { kind: Project["ui"] }) {
  if (kind === "booking")
    return (
      <div className="mu">
        <div className="mu-row"><span className="mu-av" /><div><b>DJ · Bengaluru</b><i>Sat 8 pm · 3 hrs</i></div><span className="mu-chip">Quote</span></div>
        <div className="mu-row"><span className="mu-av" /><div><b>Live band</b><i>Wedding · 5 hrs</i></div><span className="mu-chip">Contract</span></div>
        <div className="mu-box"><i>Payment</i><b>Held until both confirm</b><div className="mu-prog"><span style={{ width: "66%" }} /></div></div>
        <div className="mu-row"><span className="mu-dot" /><div><b>Jack</b><i>Plan an event within budget…</i></div></div>
      </div>
    );
  if (kind === "tax")
    return (
      <div className="mu">
        <div className="mu-box"><i>This week · Uber + Uber Eats</i><b>$758.50 earned</b><div className="mu-prog"><span style={{ width: "72%" }} /></div></div>
        <div className="mu-kpis">{[["Set aside", "$212"], ["Logbook", "Wk 8/12"], ["Car use", "86%"]].map(([k, v]) => <div key={k}><i>{k}</i><b>{v}</b></div>)}</div>
        <div className="mu-row"><span className="mu-dot" /><div><b>Q2 BAS due in 7 days</b><i>G1 · 1A · 1B ready</i></div><span className="mu-chip">PDF</span></div>
        <div className="mu-row"><span className="mu-av" /><div><b>Fuel · Ampol</b><i>Receipt read · odometer 45,210</i></div></div>
      </div>
    );
  if (kind === "agents")
    return (
      <div className="mu">
        {["Job pipeline", "Resume checker", "Application assistant", "Finance agent"].map((a, i) => (
          <div className="mu-row" key={a}><span className="mu-dot" style={{ opacity: 1 - i * 0.18 }} /><div><b>{a}</b><i>{i === 0 ? "Seek · LinkedIn · Indeed" : i === 1 ? "7-reviewer panel" : i === 2 ? "Waits for approval" : "Weekly report"}</i></div></div>
        ))}
        <div className="mu-box"><i>“Hey Jarvis”</i><b>Shared memory · local voice</b></div>
      </div>
    );
  if (kind === "dashboard")
    return (
      <div className="mu">
        <div className="mu-kpis">{["Sales", "Members", "Promos"].map((k) => <div key={k}><i>{k}</i><b>▲</b></div>)}</div>
        <div className="mu-bars">{[60, 82, 45, 70, 95, 58, 77].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}</div>
        <div className="mu-box"><i>Map</i><b>Stores by region</b></div>
      </div>
    );
  if (kind === "ml")
    return (
      <div className="mu">
        <div className="mu-box"><i>R² · held-out test</i>
          <div className="mu-hbar"><span>Linear</span><b style={{ width: "44%" }} /><em>0.415</em></div>
          <div className="mu-hbar on"><span>Random Forest</span><b style={{ width: "100%" }} /><em>0.941</em></div>
        </div>
        <div className="mu-box"><i>Feature importance</i>
          {[["Hour", 100], ["Temp", 11], ["Business day", 10], ["Feels like", 6]].map(([f, w]) => (
            <div className="mu-hbar" key={f}><span>{f}</span><b style={{ width: `${w}%` }} /></div>
          ))}
        </div>
      </div>
    );
  if (kind === "portfolio")
    return (
      <div className="mu">
        <div className="mu-box"><i>Optimal allocation · 10 ASX stocks</i>
          <div className="mu-bars" style={{ height: 120, padding: 0, boxShadow: "none" }}>
            {[22, 0, 14, 18, 0, 9, 12, 0, 15, 10].map((h, i) => <span key={i} style={{ height: `${h * 4}%`, opacity: h ? 1 : 0.15 }} />)}
          </div>
        </div>
        <div className="mu-kpis">{[["LP", "1.37%"], ["ILP", "7 / 10"], ["NLP", "min σ"]].map(([k, v]) => <div key={k}><i>{k}</i><b>{v}</b></div>)}</div>
      </div>
    );
  if (kind === "simulation")
    return (
      <div className="mu">
        <div className="mu-box"><i>Daily profit · 1,000 trials</i>
          <div className="mu-hist">{[2, 5, 9, 14, 18, 15, 10, 6, 3, 1].map((h, i) => <span key={i} style={{ height: `${h * 5}%` }} />)}</div>
          <div className="mu-hist on">{[1, 2, 4, 8, 13, 18, 16, 11, 6, 2].map((h, i) => <span key={i} style={{ height: `${h * 5}%` }} />)}</div>
        </div>
        <div className="mu-kpis">{[["$350", "$9.8K"], ["$450", "$14.4K"], ["Uplift", "+47.9%"]].map(([k, v]) => <div key={k}><i>{k}</i><b>{v}</b></div>)}</div>
      </div>
    );
  if (kind === "network")
    return (
      <div className="mu">
        <svg viewBox="0 0 300 180" className="mu-net" aria-hidden>
          {[30, 60, 90, 120, 150].map((y, i) => [60, 120].map((d) => (
            <line key={`${i}-${d}`} x1="40" y1={y} x2="150" y2={d} strokeWidth={i === 1 || i === 2 ? 3 : 0.8} opacity={i > 3 ? 0.15 : 1} />
          )))}
          {[60, 120].map((d) => [25, 55, 85, 115, 145, 165].map((o) => <line key={`${d}-${o}`} x1="150" y1={d} x2="260" y2={o} strokeWidth={1.4} />))}
          {[30, 60, 90, 120, 150].map((y) => <circle key={y} cx="40" cy={y} r="7" />)}
          {[60, 120].map((y) => <rect key={y} x="140" y={y - 10} width="20" height="20" rx="4" className="dc" />)}
          {[25, 55, 85, 115, 145, 165].map((y) => <circle key={y} cx="260" cy={y} r="5" />)}
        </svg>
        <div className="mu-kpis">{[["Routes", "10 / 27"], ["Cost", "$6,943"], ["Disrupted", "+9.0%"]].map(([k, v]) => <div key={k}><i>{k}</i><b>{v}</b></div>)}</div>
      </div>
    );
  return (
    <div className="mu mu-star">
      {["Dim Customer", "Dim Product", "Fact Sales", "Dim Market", "Dim Date"].map((t, i) => <div key={t} className={i === 2 ? "mu-fact" : ""}>{t}</div>)}
    </div>
  );
}

export function Work() {
  const [open, setOpen] = useState(0);
  return (
    <section id="work" className="sec wk" aria-labelledby="work-h">
      <style>{`
        .wk-acc{display:flex;gap:10px;height:min(78svh,600px);margin-top:48px}
        .wk-p{position:relative;flex:1;container-type:inline-size;min-width:0;border-radius:26px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);overflow:hidden;transition:flex .9s var(--ease),box-shadow .5s var(--ease);cursor:pointer}
        .wk-p.open{flex:14;cursor:default;box-shadow:inset 0 0 0 1px var(--line),0 40px 80px -40px rgba(0,0,0,.3)}
        .wk-spine{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:22px 0;transition:opacity .4s}
        .wk-p.open .wk-spine{opacity:0;pointer-events:none}
        .wk-spine h3{writing-mode:vertical-rl;transform:rotate(180deg);font-size:22px;letter-spacing:-.03em;white-space:nowrap}
        .wk-plus{width:36px;height:36px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--ink);display:grid;place-items:center;font-size:20px;transition:transform .5s var(--ease),background .3s,color .3s}
        .wk-p:hover .wk-plus{transform:rotate(90deg);background:var(--accent);color:var(--on-ink)}
        .wk-open{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:32px;padding:clamp(24px,3vw,44px);opacity:0;pointer-events:none;transition:opacity .5s var(--ease)}
        .wk-p.open .wk-open{opacity:1;pointer-events:auto;transition-delay:.35s}
        .wk-info{display:flex;flex-direction:column;gap:16px;min-width:0;overflow:auto}
        .wk-info h3{font-size:clamp(32px,3.6vw,54px);letter-spacing:-.045em;line-height:1}
        .wk-info p{color:var(--ink-2);font-size:15px}
        .wk-feat{display:grid;grid-template-columns:1fr 1fr;gap:6px 16px;font-size:13.5px}
        .wk-feat li::before{content:"— ";color:var(--faint)}
        .wk-tech{display:flex;flex-wrap:wrap;gap:6px}
        .wk-tech span{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:99px;background:var(--paper);font-size:13px}
        .wk-vis{position:relative;border-radius:20px;background:var(--paper);clip-path:inset(0 100% 0 0 round 20px);transition:clip-path 1.1s var(--ease);display:flex;align-items:center;justify-content:center;padding:24px}
        .wk-p.open .wk-vis{clip-path:inset(0 0 0 0 round 20px);transition-delay:.45s}
        .wk-vis>.mono{position:absolute;top:14px;left:16px;font-size:10px}
        .mu{width:100%;max-width:340px;display:grid;gap:10px}
        .mu-row,.mu-box{background:var(--card);border-radius:14px;padding:12px 14px;display:flex;align-items:center;gap:12px;box-shadow:0 6px 18px -10px rgba(0,0,0,.2)}
        .mu-row div,.mu-box{flex:1;min-width:0}
        .mu b{display:block;font-size:13px;font-weight:600}
        .mu i{display:block;font-style:normal;font:500 10px var(--f-mono),monospace;color:var(--mute);text-transform:uppercase}
        .mu-box{flex-direction:column;align-items:stretch;gap:4px}
        .mu-av{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#cfccc6,#8a8883)}
        .mu-dot{width:12px;height:12px;border-radius:50%;background:var(--ink)}
        .mu-chip{font-size:11px;padding:4px 10px;border-radius:99px;background:var(--ink);color:var(--on-ink)}
        .mu-prog{height:6px;border-radius:9px;background:var(--soft);margin-top:6px}.mu-prog span{display:block;height:100%;border-radius:9px;background:var(--accent)}
        .mu-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.mu-kpis div{background:var(--card);border-radius:12px;padding:10px}
        .mu-bars{height:130px;background:var(--card);border-radius:14px;padding:14px;display:flex;align-items:flex-end;gap:8px}.mu-bars span{flex:1;background:linear-gradient(var(--accent),var(--soft));border-radius:4px 4px 0 0}
        .mu-star{grid-template-columns:repeat(3,1fr);grid-template-areas:". a ." "b c d" ". e .";font-size:11px;text-align:center}
        .mu-star div{background:var(--card);border-radius:12px;padding:16px 6px;font:500 10px var(--f-mono),monospace;text-transform:uppercase}
        .mu-star div:nth-child(1){grid-area:a}.mu-star div:nth-child(2){grid-area:b}.mu-star div:nth-child(3){grid-area:c}.mu-star div:nth-child(4){grid-area:d}.mu-star div:nth-child(5){grid-area:e}
        .mu-star .mu-fact{background:var(--accent);color:var(--on-ink)}
        .mu-hbar{display:grid;grid-template-columns:84px 1fr auto;align-items:center;gap:8px;font-size:11px;color:var(--mute);margin-top:6px}
        .mu-hbar b{display:block;height:8px;border-radius:9px;background:var(--soft)}
        .mu-hbar.on b{background:var(--accent)}
        .mu-hbar em{font-style:normal;font:500 11px var(--f-mono),monospace;color:var(--ink)}
        .mu-hist{display:flex;align-items:flex-end;gap:3px;height:54px;margin-top:8px}
        .mu-hist span{flex:1;background:var(--soft);border-radius:3px 3px 0 0}
        .mu-hist.on span{background:var(--accent);opacity:.85}
        .mu-net{width:100%;background:var(--card);border-radius:14px;padding:8px}
        .mu-net line{stroke:var(--mute)}.mu-net circle{fill:var(--ink)}.mu-net .dc{fill:var(--accent)}
        .wk-spine .mono{font-size:11px}
        .wk-mark{display:flex;flex-direction:column;align-items:center;gap:10px}
        .wk-title{display:flex;align-items:center;gap:16px}
        @container (max-width:760px){.wk-open{grid-template-columns:1fr}.wk-vis{display:none}}
        @media (max-width:860px){
          .wk-acc{flex-direction:column;height:auto}
          .wk-p{flex:none;height:76px}
          .wk-p.open{height:auto}
          .wk-spine{flex-direction:row;padding:0 20px}
          .wk-spine h3{writing-mode:horizontal-tb;transform:none;font-size:20px;flex:1;margin-left:14px}
          .wk-mark{flex-direction:row}
          .wk-open{position:relative;grid-template-columns:1fr;display:none}
          .wk-p.open .wk-open{display:grid}
          .wk-vis{min-height:300px}
        }
      `}</style>
      <div className="wrap">
        <SectionHead n="03" label="Selected work" title="Things I've" accent="built." id="work-h" />
        <div className="wk-acc">
          {PROJECTS.map((p, i) => (
            <article
              key={p.id}
              className={`wk-p${open === i ? " open" : ""}`}
              onMouseEnter={() => setOpen(i)} onClick={() => setOpen(i)}
              aria-labelledby={`wk-${p.id}`}
            >
              <button className="wk-spine" onFocus={() => setOpen(i)} aria-expanded={open === i} aria-controls={`wk-o-${p.id}`} tabIndex={open === i ? -1 : 0}>
                <span className="wk-mark"><span className="mono">{p.index}</span><ProjectLogo logo={p.logo} size={36} /></span>
                <h3 aria-hidden>{p.title}</h3>
                <span className="wk-plus" aria-hidden>+</span>
                <span className="sr">Open {p.title}</span>
              </button>
              <div className="wk-open" id={`wk-o-${p.id}`}>
                <div className="wk-info">
                  <p className="mono">{p.index} — {p.kicker}</p>
                  <div className="wk-title"><ProjectLogo logo={p.logo} size={52} /><h3 id={`wk-${p.id}`}>{p.title}</h3></div>
                  <p>{p.description}</p>
                  <ul className="wk-feat">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  <div className="wk-tech">{p.tech.map((t) => <span key={t.name}><TechLogo name={t.logo} size={14} />{t.name}</span>)}</div>
                  <div className="btns">
                    <Link className="btn btn-1" href={`/projects/${p.id}`}>Read case study →</Link>
                    {p.links[0] && !p.links[0].download && <a className="btn btn-2" href={p.links[0].href} target="_blank" rel="noreferrer">{p.links[0].label} ↗</a>}
                  </div>
                </div>
                <div className="wk-vis" aria-hidden>
                  <span className="mono">Illustrative UI</span>
                  <MiniUI kind={p.ui} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
