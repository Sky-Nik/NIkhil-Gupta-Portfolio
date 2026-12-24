"use client";
import { useRef } from "react";
import { PATH, PROFILE } from "@/lib/data";
import { useScrollProgress } from "@/lib/hooks";
import { SectionHead } from "@/components/ui/SectionHead";

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const p = useScrollProgress(list, 0.65, 0.55);
  const n = PATH.length + 1;

  return (
    <section id="experience" className="sec ex" aria-labelledby="exp-h">
      <style>{`
        .ex-list{position:relative;margin-top:56px;padding-left:clamp(28px,8vw,120px);display:grid;gap:clamp(28px,5vh,52px)}
        .ex-spine,.ex-spine i{position:absolute;left:clamp(8px,3vw,48px);top:0;bottom:0;width:2px;background:var(--soft)}
        .ex-spine i{left:0;background:var(--accent);transform-origin:50% 0}
        .ex-stop{position:relative;display:grid;grid-template-columns:160px minmax(0,1fr);gap:24px;opacity:.28;transition:opacity .6s var(--ease)}
        .ex-stop.lit{opacity:1}
        .ex-stop::before{content:"";position:absolute;left:calc(-1 * clamp(28px,8vw,120px) + clamp(8px,3vw,48px) - 6px);top:6px;width:14px;height:14px;border-radius:50%;background:var(--paper);box-shadow:inset 0 0 0 2px var(--faint);transition:background .5s,box-shadow .5s}
        .ex-stop.lit::before{background:var(--accent);box-shadow:inset 0 0 0 2px var(--accent),0 0 0 6px rgba(198,244,94,.15)}
        .ex-stop h3{font-size:clamp(22px,2.4vw,32px);letter-spacing:-.035em;line-height:1.1}
        .ex-pl{font-weight:500;margin-top:4px}
        .ex-dt{color:var(--mute);margin-top:8px;max-width:640px}
        .ex-next{border:1.5px dashed var(--faint);border-radius:24px;padding:28px;max-width:520px}
        .ex-next h3{font-family:var(--f-serif),serif;font-style:italic;font-weight:400;font-size:40px;letter-spacing:-.02em}
        @media (max-width:700px){.ex-stop{grid-template-columns:1fr;gap:6px}}
      `}</style>
      <div className="wrap">
        <SectionHead n="04" label="Education & experience" title="One continuous" accent="path." id="exp-h" />
        <ol className="ex-list" ref={list}>
          <span className="ex-spine" aria-hidden><i style={{ transform: `scaleY(${p})` }} /></span>
          {PATH.map((s, i) => (
            <li key={s.title + s.place} className={`ex-stop${p >= (i + 0.3) / n ? " lit" : ""}`}>
              <p className="mono">{s.year} · {s.kind === "edu" ? "Education" : "Work"}</p>
              <div>
                <h3>{s.title}</h3>
                <p className="ex-pl">{s.place}</p>
                <p className="ex-dt">{s.detail}</p>
              </div>
            </li>
          ))}
          <li className={`ex-stop${p >= (n - 0.7) / n ? " lit" : ""}`}>
            <p className="mono">Next</p>
            <div className="ex-next"><h3>Your team?</h3><p className="ex-dt">Graduating {PROFILE.graduation} · {PROFILE.location}</p></div>
          </li>
        </ol>
      </div>
    </section>
  );
}
