import type { Metadata } from "next";
import Link from "next/link";
import { LIFE, PROFILE, SOCIALS } from "@/lib/data";
import { SocialIcon } from "@/components/ui/SocialIcon";

export const metadata: Metadata = {
  title: `Life outside work — ${PROFILE.name}`,
  description: "Travel, photography, golf, flying and scuba diving: what Nikhil Gupta gets up to outside business analytics.",
};

export default function LifePage() {
  return (
    <main className="lf">
      <style>{`
        .lf-top{position:sticky;top:0;z-index:20;background:rgba(11,11,12,.8);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
        .lf-top .wrap{display:flex;align-items:center;justify-content:space-between;height:68px}
        .lf-brand{display:flex;align-items:center;gap:12px;font-weight:600}
        .lf-back{font-size:14px;color:var(--ink-2)}.lf-back:hover{color:var(--accent)}
        .lf-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:clamp(24px,4vw,56px);align-items:center;padding:clamp(48px,9vh,96px) 0}
        .lf-hero h1{font-size:clamp(56px,8.5vw,136px);font-weight:700;letter-spacing:-.05em;line-height:.92}
        .lf-hero h1 em{font-family:var(--f-serif),serif;font-weight:400;color:var(--accent)}
        .lf-hero p{margin-top:22px;max-width:480px;color:var(--ink-2);font-size:clamp(16px,1.4vw,19px)}
        .lf-photo{border-radius:28px;overflow:hidden;aspect-ratio:4/3;box-shadow:inset 0 0 0 1px var(--line)}
        .lf-photo img{width:100%;height:100%;object-fit:cover}
        .lf-soc{display:flex;flex-wrap:wrap;gap:8px;margin-top:28px}
        .lf-soc a{display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 16px;border-radius:99px;box-shadow:inset 0 0 0 1px rgba(242,242,238,.2);font-size:14px;transition:background .3s,color .3s}
        .lf-soc a:hover{background:var(--accent);color:var(--on-ink)}
        .lf-sec{padding:clamp(56px,9vh,96px) 0;border-top:1px solid var(--line)}
        .lf-sec h2{font-size:clamp(32px,4vw,58px);font-weight:700;letter-spacing:-.045em;line-height:1;margin-bottom:32px}
        .lf-sec h2 em{font-family:var(--f-serif),serif;font-weight:400;color:var(--accent)}
        .lf-grid{columns:4 260px;column-gap:12px}
        .lf-grid figure{margin:0 0 12px;break-inside:avoid;border-radius:18px;overflow:hidden;background:var(--card)}
        .lf-grid img{width:100%;height:auto;transition:transform .8s var(--ease),filter .8s var(--ease);filter:saturate(.9)}
        .lf-grid figure:hover img{transform:scale(1.04);filter:saturate(1.1)}
        .lf-vids{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}
        .lf-vids iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:20px;background:var(--card)}
        .lf-vids p{margin-top:10px;font-size:14px;color:var(--mute)}
        .lf-cta{text-align:center;padding:clamp(72px,12vh,128px) 0;border-top:1px solid var(--line)}
        .lf-cta h2{font-size:clamp(40px,6vw,88px);font-weight:700;letter-spacing:-.05em;line-height:1;margin:10px 0 28px}
        .lf-cta h2 em{font-family:var(--f-serif),serif;font-weight:400;color:var(--accent)}
        .lf-cta .btns{justify-content:center}
        .lf-foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding:24px 0 40px;border-top:1px solid var(--line)}
        @media (max-width:820px){.lf-hero{grid-template-columns:1fr}}
      `}</style>

      <header className="lf-top">
        <div className="wrap">
          <Link href="/" className="lf-brand"><img src="/logos/Nikhil-Mark-Dark.svg" alt="" width={36} height={36} />{PROFILE.name}</Link>
          <Link href="/" className="lf-back">← Back to portfolio</Link>
        </div>
      </header>

      <div className="wrap">
        <section className="lf-hero">
          <div>
            <p className="tag mono"><b>Off the clock</b></p>
            <h1>Life outside <em>work.</em></h1>
            <p>{LIFE.intro}</p>
            <div className="lf-soc">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer"><SocialIcon name={s.icon} size={16} />{s.name}</a>
              ))}
            </div>
          </div>
          <div className="lf-photo"><img src={LIFE.hero.src} alt={LIFE.hero.alt} /></div>
        </section>
      </div>

      <section className="lf-sec" id="gallery"><div className="wrap">
        <p className="tag mono"><b>01</b> — The gallery</p>
        <h2>The road, the cockpit and <em>the reef.</em></h2>
        <div className="lf-grid">
          {LIFE.gallery.map((g) => (
            <figure key={g}><img src={`/life/${g}.webp`} alt={g.replace(/-\d$/, "").replace(/-/g, " ")} loading="lazy" decoding="async" /></figure>
          ))}
        </div>
      </div></section>

      <section className="lf-sec" id="video"><div className="wrap">
        <p className="tag mono"><b>02</b> — On video</p>
        <h2>Watch it <em>instead.</em></h2>
        <div className="lf-vids">
          {LIFE.videos.map((v) => (
            <div key={v.id}>
              <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}`} title={v.title} loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
              <p>{v.title}</p>
            </div>
          ))}
        </div>
      </div></section>

      <div className="wrap">
        <section className="lf-cta">
          <p className="mono">Want the stories behind the photos?</p>
          <h2>Let&apos;s talk <em>about it.</em></h2>
          <div className="btns">
            <a className="btn btn-1" href={`mailto:${PROFILE.email}`}>Get in touch ↗</a>
            <Link className="btn btn-2" href="/#work">See my work →</Link>
          </div>
        </section>
        <footer className="lf-foot mono">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <Link href="/">Back to portfolio ↑</Link>
        </footer>
      </div>
    </main>
  );
}
