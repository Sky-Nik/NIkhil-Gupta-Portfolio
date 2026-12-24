"use client";
import { useEffect, useRef, useState } from "react";
import { ACHIEVEMENTS, type Achievement } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";
import { SectionHead } from "@/components/ui/SectionHead";
import { TechLogo, brandColor } from "@/components/ui/TechLogo";

function Count({ a, go }: { a: Achievement; go: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!go) return;
    if (prefersReducedMotion()) return setV(a.value);
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      setV(a.value * (1 - Math.pow(1 - k, 4))); // easeOutQuart
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [go, a.value]);
  const txt = a.decimals ? v.toFixed(a.decimals) : Math.round(v).toLocaleString("en-AU");
  return <>{a.prefix}{txt}{a.suffix}</>;
}

export function Achievements() {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [travel, setTravel] = useState(0);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<boolean[]>(() => ACHIEVEMENTS.map(() => false));

  useEffect(() => {
    const measure = () => { const t = track.current; if (t) setTravel(Math.max(0, t.scrollWidth - innerWidth)); };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const o = outer.current, t = track.current;
      if (!o || !t) return;
      const p = travel ? Math.min(1, Math.max(0, -o.getBoundingClientRect().top / travel)) : 0;
      t.style.transform = `translate3d(${-p * travel}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      const cx = innerWidth / 2; let best = 0, bd = Infinity;
      Array.from(t.children).forEach((c, i) => {
        const r = c.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - cx);
        if (d < bd) { bd = d; best = i; }
        if (r.left < innerWidth * 0.9 && r.right > 0 && r.top < innerHeight) setSeen((s) => (s[i] ? s : s.map((x, j) => x || j === i)));
      });
      setActive(best);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [travel]);

  return (
    <section id="achievements" ref={outer} className="ac" style={{ height: `calc(100svh + ${travel}px)` }} aria-labelledby="ach-h">
      <style>{`
        .ac{position:relative}
        .ac-pin{position:sticky;top:0;height:100svh;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:clamp(24px,5vh,48px)}
        .ac-head{width:100%;display:flex;align-items:flex-end;justify-content:space-between;gap:24px}
        .ac-prog{width:min(240px,30vw);height:2px;background:var(--soft);position:relative;margin-bottom:12px}
        .ac-prog span{position:absolute;inset:0;background:var(--accent);transform-origin:0 50%;transform:scaleX(0)}
        .ac-track{display:flex;gap:20px;padding:20px var(--gutter);width:max-content;will-change:transform}
        .ac-c{width:clamp(340px,40vw,540px);height:clamp(260px,36vh,310px);background:var(--card);border-radius:28px;padding:26px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:inset 0 0 0 1px var(--line);transition:transform .6s var(--ease),box-shadow .6s var(--ease)}
        .ac-c.on{transform:translateY(-12px);box-shadow:inset 0 0 0 1px var(--line),0 40px 70px -30px rgba(0,0,0,.3)}
        .ac-top{display:flex;justify-content:space-between;align-items:flex-start}
        .ac-logo{width:72px;height:72px;border-radius:20px;display:grid;place-items:center;background:var(--paper);position:relative;color:var(--ink)}
        .ac-logo::before{content:"";position:absolute;inset:-6px;border-radius:26px;background:var(--glow);opacity:.08;filter:blur(14px);transition:opacity .6s}
        .ac-c.on .ac-logo::before{opacity:.28}
        .ac-logo>*{position:relative}
        .ac-bot{display:flex;justify-content:space-between;align-items:flex-end;gap:16px}
        .ac-bot h3{font-size:20px;letter-spacing:-.03em}
        .ac-bot p{font-size:13px;color:var(--mute);max-width:220px}
        .ac-num{font-size:clamp(48px,6vw,88px);font-weight:700;letter-spacing:-.06em;line-height:.85;white-space:nowrap;font-variant-numeric:tabular-nums}
        .ac-end{display:flex;align-items:center;padding:0 40px;font-family:var(--f-serif),serif;font-style:italic;font-size:clamp(32px,4vw,56px);color:var(--mute);white-space:nowrap}
        @media (max-width:700px){.ac-c{width:86vw}.ac-num{font-size:52px}}
      `}</style>
      <div className="ac-pin">
        <div className="wrap ac-head">
          <SectionHead n="05" label="Achievements" title="Impact in" accent="numbers." id="ach-h" />
          <div className="ac-prog" aria-hidden><span ref={bar} /></div>
        </div>
        <div className="ac-track" ref={track}>
          {ACHIEVEMENTS.map((a, i) => (
            <article key={a.label} className={`ac-c${active === i ? " on" : ""}`}>
              <div className="ac-top">
                <span className="ac-logo" style={{ "--glow": brandColor(a.logo) } as React.CSSProperties}><TechLogo name={a.logo} size={34} /></span>
                <span className="mono">{String(i + 1).padStart(2, "0")} / {String(ACHIEVEMENTS.length).padStart(2, "0")}</span>
              </div>
              <div className="ac-bot">
                <div><p className="mono">{a.caption}</p><h3>{a.label}</h3><p>{a.detail}</p></div>
                <span className="ac-num" aria-label={`${a.prefix ?? ""}${a.decimals ? a.value.toFixed(a.decimals) : a.value.toLocaleString("en-AU")}${a.suffix ?? ""}`}>
                  <Count a={a} go={seen[i]} />
                </span>
              </div>
            </article>
          ))}
          <div className="ac-end">and counting →</div>
        </div>
      </div>
    </section>
  );
}
