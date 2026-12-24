import { ProjectLogo } from "@/components/ui/ProjectLogo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROFILE, PROJECTS, type Project } from "@/lib/data";
import { TechLogo } from "@/components/ui/TechLogo";

// Same paths as the previous portfolio (/projects/<id>) so links already shared, like the one on the résumé, keep working.
export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ id: p.id }));

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = PROJECTS.find((x) => x.id === id);
  return p ? { title: `${p.title} — ${PROFILE.name}`, description: p.description } : {};
}

function Bars({ c }: { c: NonNullable<Project["comparisons"]>[number] }) {
  const max = Math.max(...c.models.map((m) => m.value));
  return (
    <div className="cs-card">
      <h3>{c.metric}</h3>
      <p className="mono">{c.note}</p>
      {c.models.map((m) => (
        <div key={m.name} className={`cs-bar${m.winner ? " win" : ""}`}>
          <span>{m.name}</span>
          <i><b style={{ width: `${(m.value / max) * 100}%` }} /></i>
          <em>{m.display}</em>
        </div>
      ))}
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const i = PROJECTS.findIndex((x) => x.id === id);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const maxImp = p.importance ? Math.max(...p.importance.map((f) => f.importance)) : 1;
  let n = 0;
  const sec = (label: string) => <p className="tag mono"><b>{String(++n).padStart(2, "0")}</b> — {label}</p>;

  return (
    <main className="cs">
      <style>{`
        .cs-top{position:sticky;top:0;z-index:20;background:rgba(11,11,12,.8);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
        .cs-top .wrap{display:flex;align-items:center;justify-content:space-between;height:68px}
        .cs-brand{display:flex;align-items:center;gap:12px;font-weight:600}
        .cs-mark{width:36px;height:36px}
        .cs-back{font-size:14px;color:var(--ink-2)}.cs-back:hover{color:var(--accent)}
        .cs-hero{padding:clamp(56px,10vh,110px) 0 clamp(40px,7vh,72px);border-bottom:1px solid var(--line)}
        .cs-hero h1{font-size:clamp(48px,8vw,124px);font-weight:700;letter-spacing:-.05em;line-height:.95;margin:6px 0 18px}
        .cs-kick{font-family:var(--f-serif),serif;font-style:italic;font-size:clamp(22px,2.4vw,32px);color:var(--accent)}
        .cs-lead{max-width:760px;color:var(--ink-2);font-size:clamp(16px,1.4vw,19px);margin-top:18px}
        .cs-impact{display:inline-flex;align-items:center;gap:10px;margin-top:26px;padding:10px 16px;border-radius:99px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);font:500 13px var(--f-mono),monospace}
        .cs-impact::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--accent)}
        .cs-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:22px}
        .cs-chips span{display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 13px;border-radius:99px;background:var(--soft);font-size:13px}
        .cs-hero .btns{margin-top:30px}
        .cs-sec{padding:clamp(56px,9vh,96px) 0;border-bottom:1px solid var(--line)}
        .cs-sec h2{font-size:clamp(30px,3.6vw,52px);font-weight:700;letter-spacing:-.04em;line-height:1.05;margin-bottom:28px}
        .cs-sec h2 em{font-family:var(--f-serif),serif;font-weight:400;color:var(--accent)}
        .cs-two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
        .cs-card{background:var(--card);border-radius:24px;padding:clamp(22px,3vw,34px);box-shadow:inset 0 0 0 1px var(--line)}
        .cs-card h3{font-size:20px;letter-spacing:-.02em;margin-bottom:10px}
        .cs-card p{color:var(--ink-2)}
        .cs-card.hl{box-shadow:inset 0 0 0 1px rgba(198,244,94,.35)}
        .cs-card.hl h3{color:var(--accent)}
        .cs-sum{max-width:860px;font-size:clamp(17px,1.5vw,21px);line-height:1.6;color:var(--ink-2)}
        .cs-nums{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
        .cs-nums div{background:var(--card);border-radius:22px;padding:24px;box-shadow:inset 0 0 0 1px var(--line)}
        .cs-nums b{display:block;font-size:clamp(32px,3.6vw,52px);letter-spacing:-.05em;line-height:1;color:var(--accent)}
        .cs-nums span{display:block;margin-top:10px;font-size:14px;color:var(--mute)}
        .cs-fig{background:#f4f2ee;border-radius:24px;padding:clamp(12px,2vw,24px);overflow:hidden}
        .cs-fig img{width:100%;height:auto;border-radius:12px}
        .cs-cap{margin-top:12px;color:var(--mute);font-size:14px}
        .cs-tab{width:100%;height:min(80vh,860px);border:0;border-radius:24px;background:#fff}
        .cs-bars{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px}
        .cs-bar{display:grid;grid-template-columns:150px 1fr 80px;align-items:center;gap:14px;margin-top:16px;font-size:14px;color:var(--ink-2)}
        .cs-bar i{display:block;height:12px;border-radius:9px;background:var(--soft);overflow:hidden}
        .cs-bar b{display:block;height:100%;border-radius:9px;background:var(--mute)}
        .cs-bar.win b{background:var(--accent)}
        .cs-bar em{font-style:normal;font:500 14px var(--f-mono),monospace;text-align:right;color:var(--ink)}
        .cs-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;counter-reset:s}
        .cs-steps li{background:var(--card);border-radius:22px;padding:24px;box-shadow:inset 0 0 0 1px var(--line);counter-increment:s}
        .cs-steps li::before{content:counter(s,decimal-leading-zero);font:500 12px var(--f-mono),monospace;color:var(--accent)}
        .cs-steps h3{font-size:18px;margin:10px 0 8px}
        .cs-steps p{color:var(--ink-2);font-size:14.5px}
        .cs-table{width:100%;border-collapse:collapse;font-size:14.5px}
        .cs-table th{text-align:left;font:500 12px var(--f-mono),monospace;text-transform:uppercase;color:var(--mute);padding:0 12px 12px}
        .cs-table td{padding:14px 12px;border-top:1px solid var(--line);color:var(--ink-2);vertical-align:top}
        .cs-table td:first-child{font-family:var(--f-mono),monospace;color:var(--accent);white-space:nowrap}
        .cs-table td:nth-child(2){font-family:var(--f-mono),monospace;color:var(--ink);text-align:right;white-space:nowrap}
        .cs-feat{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}
        .cs-feat li{padding:16px 18px;border-radius:16px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line)}
        .cs-feat li::before{content:"→ ";color:var(--accent)}
        .cs-nav{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:clamp(48px,8vh,88px) 0}
        .cs-nav a{display:block;padding:28px;border-radius:24px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);transition:box-shadow .4s var(--ease),transform .4s var(--ease)}
        .cs-nav a:hover{transform:translateY(-3px);box-shadow:inset 0 0 0 1px var(--accent)}
        .cs-nav b{display:block;font-size:clamp(22px,2.4vw,34px);letter-spacing:-.03em;margin-top:8px}
        .cs-nav a:last-child{text-align:right}
        .cs-title{display:flex;align-items:center;gap:20px;flex-wrap:wrap}
        .cs-foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding:24px 0 40px;border-top:1px solid var(--line)}
        @media (max-width:820px){.cs-two,.cs-nav{grid-template-columns:1fr}.cs-nums{grid-template-columns:1fr 1fr}.cs-bar{grid-template-columns:110px 1fr 64px}.cs-nav a:last-child{text-align:left}.cs-table td:nth-child(3){min-width:180px}.cs-tw{overflow-x:auto}}
      `}</style>

      <header className="cs-top">
        <div className="wrap">
          <Link href="/" className="cs-brand"><img className="cs-mark" src="/logos/Nikhil-Mark-Dark.svg" alt="" width={36} height={36} />{PROFILE.name}</Link>
          <Link href="/#work" className="cs-back">← All work</Link>
        </div>
      </header>

      <section className="cs-hero">
        <div className="wrap">
          <p className="mono">{p.index} / {String(PROJECTS.length).padStart(2, "0")} · {p.category}</p>
          <div className="cs-title"><ProjectLogo logo={p.logo} size={72} /><h1>{p.title}</h1></div>
          <p className="cs-kick">{p.kicker}</p>
          <p className="cs-lead">{p.description}</p>
          <p className="cs-impact">{p.impact}</p>
          <div className="cs-chips">{p.tech.map((t) => <span key={t.name}><TechLogo name={t.logo} size={15} />{t.name}</span>)}</div>
          {p.links.length > 0 && (
            <div className="btns">
              {p.links.map((l, k) => l.download
                ? <a key={l.href} className="btn btn-2" href={l.href} download>{l.label} ↓</a>
                : <a key={l.href} className={`btn ${k === 0 ? "btn-1" : "btn-2"}`} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
            </div>
          )}
        </div>
      </section>

      {(p.problem || p.outcome) && (
        <section className="cs-sec"><div className="wrap">
          {sec("The brief")}
          <h2>Problem &amp; <em>outcome.</em></h2>
          <div className="cs-two">
            {p.problem && <div className="cs-card"><h3>The problem</h3><p>{p.problem}</p></div>}
            {p.outcome && <div className="cs-card hl"><h3>The outcome</h3><p>{p.outcome}</p></div>}
          </div>
          {p.summary && <p className="cs-sum" style={{ marginTop: 32 }}>{p.summary}</p>}
        </div></section>
      )}

      {p.keyNumbers && (
        <section className="cs-sec"><div className="wrap">
          {sec("Key numbers")}
          <h2>By the <em>numbers.</em></h2>
          <div className="cs-nums">{p.keyNumbers.map((k) => <div key={k.label}><b>{k.value}</b><span>{k.label}</span></div>)}</div>
        </div></section>
      )}

      {p.tableau && (
        <section className="cs-sec"><div className="wrap">
          {sec("Live dashboard")}
          <h2>Explore it <em>yourself.</em></h2>
          <iframe className="cs-tab" loading="lazy" title={`${p.title} Tableau dashboard`}
            src={`https://public.tableau.com/views/${p.tableau}?:showVizHome=no&:embed=true&:toolbar=yes&:tabs=no`} />
        </div></section>
      )}

      {p.diagram && (
        <section className="cs-sec"><div className="wrap">
          {sec("How it works")}
          <h2>The <em>model.</em></h2>
          <figure className="cs-fig" style={{ margin: 0 }}><img src={p.diagram.src} alt={p.diagram.caption} loading="lazy" /></figure>
          <p className="cs-cap">{p.diagram.caption}</p>
        </div></section>
      )}

      {(p.comparisons || p.importance) && (
        <section className="cs-sec"><div className="wrap">
          {sec("Results")}
          <h2>What the data <em>said.</em></h2>
          <div className="cs-bars">
            {p.comparisons?.map((c) => <Bars key={c.metric} c={c} />)}
            {p.importance && (
              <div className="cs-card">
                <h3>Feature importance</h3>
                <p className="mono">Random Forest · share of predictive power</p>
                {p.importance.map((f, k) => (
                  <div key={f.feature} className={`cs-bar${k === 0 ? " win" : ""}`}>
                    <span>{f.feature}</span>
                    <i><b style={{ width: `${(f.importance / maxImp) * 100}%` }} /></i>
                    <em>{(f.importance * 100).toFixed(1)}%</em>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div></section>
      )}

      {p.methodology && (
        <section className="cs-sec"><div className="wrap">
          {sec("Approach")}
          <h2>Step by <em>step.</em></h2>
          <ol className="cs-steps">{p.methodology.map((m) => <li key={m.title}><h3>{m.title}</h3><p>{m.detail}</p></li>)}</ol>
        </div></section>
      )}

      {p.schema && (
        <section className="cs-sec"><div className="wrap">
          {sec("Schema")}
          <h2>Star schema <em>tables.</em></h2>
          <div className="cs-card cs-tw">
            <table className="cs-table">
              <thead><tr><th>Table</th><th style={{ textAlign: "right" }}>Rows</th><th>Contents</th></tr></thead>
              <tbody>{p.schema.map((t) => <tr key={t.name}><td>{t.name}</td><td>{t.rows}</td><td>{t.description}</td></tr>)}</tbody>
            </table>
          </div>
        </div></section>
      )}

      <section className="cs-sec"><div className="wrap">
        {sec("Highlights")}
        <h2>At a <em>glance.</em></h2>
        <ul className="cs-feat">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
      </div></section>

      <div className="wrap">
        <nav className="cs-nav" aria-label="More projects">
          <Link href={`/projects/${prev.id}`}><span className="mono">← Previous</span><b>{prev.title}</b></Link>
          <Link href={`/projects/${next.id}`}><span className="mono">Next →</span><b>{next.title}</b></Link>
        </nav>
        <footer className="cs-foot mono">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <Link href="/#contact">Get in touch →</Link>
        </footer>
      </div>
    </main>
  );
}
