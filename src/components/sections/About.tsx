"use client";
import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";

const FACTS = [
  ["Location", PROFILE.location],
  ["Education", "Master of Business Analytics, Deakin University"],
  ["Latest role", "Data Analyst, World Vision Australia industry project"],
  ["Email", PROFILE.email],
];

const BACK = [
  "Business & Data Analyst",
  "Master of Business Analytics, Deakin · B.E. ECE, RVCE",
  "19 months full-time BA at Upride Networks",
  "Built Crackerjack, JARVIS & a 60,942-donor risk model",
  "Robotics Division Head, Deakin Engineering Society",
];

export function About() {
  const swing = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  // Damped pendulum: pointer velocity kicks the angle, a spring pulls it home, idle sway when calm.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let a = 0, v = 0, lastX = 0, lastT = 0, kick = 0, idle = 0, raf = 0;
    const move = (e: PointerEvent) => {
      const now = performance.now();
      if (lastT) kick += ((e.clientX - lastX) / Math.max(8, now - lastT)) * 0.9;
      lastX = e.clientX; lastT = now; idle = 0;
    };
    const loop = (t: number) => {
      idle += 1;
      const sway = idle > 90 ? Math.sin(t / 1400) * 1.6 : 0;
      v += (-0.035 * (a - sway) - 0.09 * v + kick) ;
      kick = 0;
      a = Math.max(-18, Math.min(18, a + v));
      if (swing.current) swing.current.style.transform = `rotate(${a.toFixed(2)}deg)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  const strap = `${PROFILE.name.toUpperCase()} · ${PROFILE.role.toUpperCase()} · `;

  return (
    <section id="about" className="sec ab" aria-labelledby="about-h">
      <style>{`
        .ab-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px minmax(0,1fr);gap:clamp(24px,4vw,64px);align-items:stretch}
        .ab-l,.ab-r{display:flex;flex-direction:column;justify-content:center;gap:22px}
        .ab-hi{font-size:clamp(34px,4vw,56px);font-weight:700;letter-spacing:-.045em;line-height:1}
        .ab-hi em{font-family:var(--f-serif),serif;font-weight:400;color:var(--accent)}
        .ab-l p{color:var(--ink-2)}
        .ab-c{position:relative;min-height:600px}
        .ab-swing{position:absolute;left:50%;top:calc(-1 * var(--sec));width:300px;margin-left:-150px;transform-origin:50% 0;display:flex;flex-direction:column;align-items:center}
        .ab-strap{width:30px;height:calc(var(--sec) + 56px);background:var(--soft);overflow:hidden;position:relative}
        .ab-strap span{position:absolute;left:50%;top:0;writing-mode:vertical-rl;font:500 9px var(--f-mono),monospace;letter-spacing:.2em;color:var(--accent);white-space:nowrap;transform:translateX(-50%);animation:ab-scroll 18s linear infinite}
        @keyframes ab-scroll{to{transform:translate(-50%,-50%)}}
        .ab-clip{width:40px;height:26px;border-radius:6px;background:linear-gradient(#e2e0dc,#9c9a96);box-shadow:inset 0 0 0 1px rgba(0,0,0,.25);position:relative}
        .ab-clip::after{content:"";position:absolute;left:50%;bottom:-10px;width:12px;height:14px;margin-left:-6px;border-radius:0 0 6px 6px;box-shadow:inset 0 0 0 3px #a8a6a2}
        .ab-card{margin-top:8px;width:300px;height:404px;perspective:1200px;cursor:pointer;border-radius:22px}
        .ab-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .9s var(--ease)}
        .ab-card.flip .ab-in{transform:rotateY(180deg)}
        @media (hover:hover){.ab-card:hover .ab-in{transform:rotateY(180deg)}}
        .ab-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--card);border-radius:22px;box-shadow:inset 0 0 0 1px var(--line),0 30px 60px -20px rgba(0,0,0,.25);overflow:hidden;display:flex;flex-direction:column}
        .ab-back{transform:rotateY(180deg);padding:28px 24px;gap:10px}
        .ab-band{background:var(--accent);color:var(--on-ink);font:600 11px var(--f-mono),monospace;letter-spacing:.24em;text-align:center;padding:14px 0 12px}
        .ab-ph{margin:18px auto 12px;width:128px;height:156px;border-radius:16px;padding:3px;background:linear-gradient(160deg,#d9d6d0,#7d7b77);box-shadow:0 0 0 8px rgba(242,242,238,.04),0 14px 30px -10px rgba(0,0,0,.35)}
        .ab-ph div{width:100%;height:100%;border-radius:13px;overflow:hidden}
        .ab-ph img{width:100%;height:100%;object-fit:cover;transition:transform .7s var(--ease)}
        .ab-card:hover .ab-ph img{transform:scale(1.08)}
        .ab-nm{text-align:center;font-weight:700;letter-spacing:-.03em;font-size:20px;line-height:1.1}
        .ab-rl{text-align:center;font-size:12px;color:var(--mute);margin-top:4px}
        .ab-rows{margin:12px 22px 0;display:grid;gap:4px}
        .ab-rows div{display:flex;justify-content:space-between;font:500 10.5px var(--f-mono),monospace;text-transform:uppercase;color:var(--mute);border-bottom:1px dashed var(--line);padding-bottom:3px}
        .ab-rows b{color:var(--ink);font-weight:500}
        .ab-foot{margin-top:auto;display:flex;align-items:center;justify-content:space-between;padding:0 22px 18px}
        .ab-bar{height:26px;width:150px;background:repeating-linear-gradient(90deg,var(--ink) 0 2px,transparent 2px 4px,var(--ink) 4px 5px,transparent 5px 8px,var(--ink) 8px 11px,transparent 11px 12px)}
        .ab-holo{width:38px;height:38px;border-radius:50%;background:conic-gradient(#e8e6e2,#b9b7b3,#f7f6f4,#9d9b97,#e8e6e2);box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}
        .ab-back h3{font:600 11px var(--f-mono),monospace;letter-spacing:.2em;text-transform:uppercase;color:var(--mute)}
        .ab-back li{font-size:14px;line-height:1.35;padding:7px 0;border-bottom:1px solid var(--line)}
        .ab-sig{margin-top:auto;font-family:var(--f-serif),serif;font-style:italic;font-size:30px}
        .ab-back small{font:500 10px var(--f-mono),monospace;color:var(--mute);text-transform:uppercase}
        .ab-facts div{display:flex;justify-content:space-between;gap:16px;padding:14px 0;border-bottom:1px solid var(--line)}
        .ab-facts dt{color:var(--mute)}
        .ab-facts dd{margin:0;text-align:right;font-weight:500;overflow-wrap:anywhere}
        .ab-q{font-family:var(--f-serif),serif;font-style:italic;font-size:clamp(24px,2.2vw,32px);line-height:1.15;color:var(--ink-2)}
        @media (max-width:1060px){.ab-grid{grid-template-columns:1fr}.ab-c{order:-1;min-height:520px}}
      `}</style>
      <div className="wrap ab-grid">
        <div className="ab-l">
          <p className="tag mono rv"><b>01</b> — About</p>
          <h2 className="ab-hi" id="about-h"><span className="rv-mask"><span>Hi, I&apos;m <em>{PROFILE.first}.</em></span></span></h2>
          <p className="rv" style={{ "--i": 1 } as React.CSSProperties}>{PROFILE.resumeSummary}</p>
          <p className="rv mono" style={{ "--i": 2 } as React.CSSProperties}>{PROFILE.visa}</p>
          <div className="btns rv" style={{ "--i": 3 } as React.CSSProperties}>
            <a className="btn btn-1" href={PROFILE.resume} download>Résumé ↓</a>
            <a className="btn btn-2" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="btn btn-2" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>

        <div className="ab-c">
          <div className="ab-swing" ref={swing}>
            <div className="ab-strap" aria-hidden><span>{strap.repeat(6)}</span></div>
            <div className="ab-clip" aria-hidden />
            <div
              className={`ab-card${flipped ? " flip" : ""}`}
              role="button" tabIndex={0} aria-pressed={flipped}
              aria-label={`ID card for ${PROFILE.name}. Press to flip.`}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped((f) => !f); } }}
            >
              <div className="ab-in">
                <div className="ab-face">
                  <div className="ab-band">ANALYST ID</div>
                  <div className="ab-ph"><div><img src="/portrait-bust.webp" alt={`Photo of ${PROFILE.name}`} /></div></div>
                  <p className="ab-nm">{PROFILE.name}</p>
                  <p className="ab-rl">{PROFILE.role}</p>
                  <div className="ab-rows">
                    <div><span>ID No.</span><b>{PROFILE.initials}-2026</b></div>
                    <div><span>Dept.</span><b>Business Analytics</b></div>
                    <div><span>Valid till</span><b>{PROFILE.graduation}</b></div>
                  </div>
                  <div className="ab-foot"><span className="ab-bar" aria-hidden /><span className="ab-holo" aria-hidden /></div>
                </div>
                <div className="ab-face ab-back">
                  <h3>What I am</h3>
                  <ul>{BACK.map((l) => <li key={l}>{l}</li>)}</ul>
                  <p className="ab-sig" aria-hidden>{PROFILE.name}</p>
                  <small>If found, say hello · {PROFILE.email}</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="ab-r">
          <p className="mono rv">Quick facts</p>
          <dl className="ab-facts">
            {FACTS.map(([k, v], i) => (
              <div key={k} className="rv" style={{ "--i": i } as React.CSSProperties}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <p className="ab-q rv">“Turning stakeholder requirements and messy data into models, dashboards and clear recommendations.”</p>
        </div>
      </div>
    </section>
  );
}
