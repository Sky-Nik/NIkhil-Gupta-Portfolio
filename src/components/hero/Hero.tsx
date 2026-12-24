"use client";
import { PROFILE } from "@/lib/data";

export function Hero() {
  return (
    <section id="hero" aria-label="Hero" style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 var(--gutter) clamp(60px, 10vw, 120px)" }}>
      <style>{`
        .hero-label { font-size: 11px; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: var(--accent); font-family: var(--f-mono); margin-bottom: 24px; }
        .hero-h1 { font-size: clamp(56px, 9vw, 140px); font-weight: 700; letter-spacing: -.04em; line-height: .95; margin-bottom: 40px; }
        .hero-h1 em { font-family: var(--f-serif); font-weight: 400; font-style: italic; color: var(--accent); }
        .hero-sub { font-size: clamp(14px, 1.5vw, 18px); color: var(--muted); max-width: 480px; line-height: 1.6; }
      `}</style>
      <p className="hero-label">{PROFILE.role}</p>
      <h1 className="hero-h1">
        {PROFILE.name.split(" ")[0]}{" "}
        <em>{PROFILE.name.split(" ").slice(1).join(" ")}</em>
      </h1>
      <p className="hero-sub">{PROFILE.resumeSummary.split(".")[0]}.</p>
    </section>
  );
}
