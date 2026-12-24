"use client";
import { useState } from "react";
import { PROFILE, SOCIALS } from "@/lib/data";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { scrollToTarget } from "@/lib/scroll";

function Hop({ text }: { text: string }) {
  return (
    <span aria-hidden>
      {text.split("").map((c, i) => (
        <span key={i} className="ct-l" onMouseEnter={(e) => {
          const el = e.currentTarget; el.classList.remove("hop"); void el.offsetWidth; el.classList.add("hop");
        }}>{c === " " ? " " : c}</span>
      ))}
    </span>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };
  const badge = "SAY HELLO · SAY HELLO · SAY HELLO · ";

  return (
    <section id="contact" className="sec ct" aria-labelledby="ct-h">
      <style>{`
        .ct-h{font-size:clamp(44px,9vw,150px);font-weight:700;letter-spacing:-.055em;line-height:.95;margin-top:8px}
        .ct-h em{font-family:var(--f-serif),serif;font-weight:400;color:var(--accent);letter-spacing:-.02em}
        .ct-l{display:inline-block}
        .ct-l.hop{animation:ct-hop .6s var(--ease)}
        @keyframes ct-hop{30%{transform:translateY(-.14em)}60%{transform:translateY(.02em)}}
        .ct-row{display:flex;flex-wrap:wrap;align-items:center;gap:16px;margin-top:56px}
        .ct-mail{font-size:clamp(22px,3.4vw,44px);font-weight:600;letter-spacing:-.03em;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:8px;overflow-wrap:anywhere}
        .ct-copy{height:36px;padding:0 16px;border-radius:99px;box-shadow:inset 0 0 0 1px var(--ink);font-size:14px;transition:background .3s,color .3s}
        .ct-copy:hover{background:var(--ink);color:var(--on-ink)}
        .ct-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
        .ct-badge{position:absolute;right:var(--gutter);top:var(--sec);width:132px;height:132px;animation:ct-spin 16s linear infinite}
        .ct-badge text{font:500 10.5px var(--f-mono),monospace;letter-spacing:.18em;fill:var(--ink)}
        @keyframes ct-spin{to{transform:rotate(360deg)}}
        .ct-ft{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:clamp(80px,14vh,140px);padding-top:24px;border-top:1px solid var(--line)}
        .ct-ft a{text-decoration:underline;text-underline-offset:4px}
        @media (max-width:860px){.ct-badge{position:static;margin-bottom:24px;width:100px;height:100px}}
      `}</style>
      <div className="wrap" style={{ position: "relative" }}>
        <svg className="ct-badge" viewBox="0 0 132 132" aria-hidden>
          <defs><path id="ct-c" d="M66,66 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" /></defs>
          <text><textPath href="#ct-c">{badge}</textPath></text>
          <circle cx="66" cy="66" r="5" fill="#c6f45e" />
        </svg>
        <p className="tag mono rv"><b>06</b> — Contact</p>
        <h2 className="ct-h" id="ct-h">
          <span className="sr">Let&apos;s build something together.</span>
          <Hop text="Let's build" /><br /><Hop text="something " /><em><Hop text="together." /></em>
        </h2>
        <div className="ct-row rv">
          <a className="ct-mail" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <button className="ct-copy" onClick={copy}>{copied ? "Copied ✓" : "Copy"}</button>
          <span className="sr" aria-live="polite">{copied ? "Email copied to clipboard" : ""}</span>
        </div>
        <div className="ct-links rv">
          <a className="btn btn-2" href={PROFILE.phoneHref}>{PROFILE.phone}</a>
          {SOCIALS.map((so) => (
            <a key={so.name} className="btn btn-2" href={so.href} target="_blank" rel="noreferrer"><SocialIcon name={so.icon} size={16} />{so.name} ↗</a>
          ))}
        </div>
        <footer className="ct-ft mono">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToTarget(0); }}>Back to top ↑</a>
          <span>Built with Next.js</span>
        </footer>
      </div>
    </section>
  );
}
