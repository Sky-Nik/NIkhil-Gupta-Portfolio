"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HERO_LINES, HERO_VIDEO, LIFE, PROFILE, SOCIALS } from "@/lib/data";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { prefersReducedMotion } from "@/lib/hooks";
import { scrollToTarget } from "@/lib/scroll";

// Sequence: idle (seated typing, silent loop) → intro once (stand, wave, talk, sit back) → idle again.
// Both clips start and end on the same seated frame, so the swaps are seamless.
export function Hero() {
  const sec = useRef<HTMLElement>(null);
  const idle = useRef<HTMLVideoElement>(null);
  const intro = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false); // intro is the visible clip
  const [soundOn, setSoundOn] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [line, setLine] = useState(-1);
  const wantSound = useRef(true); // false once the visitor mutes manually
  const visible = useRef(true);

  const startIntro = () => {
    const v = intro.current;
    if (!v) return;
    v.currentTime = 0;
    v.muted = !wantSound.current;
    setPlaying(true);
    window.setTimeout(() => idle.current?.pause(), 300); // after the .25 s fade
    v.play().then(() => { setSoundOn(!v.muted); setBlocked(false); })
      .catch(() => { v.muted = true; setSoundOn(false); setBlocked(true); v.play().catch(() => {}); });
  };

  useEffect(() => {
    if (!HERO_VIDEO) return;
    const i = idle.current!, v = intro.current!;
    i.play().catch(() => {});
    const t = prefersReducedMotion() ? 0 : window.setTimeout(startIntro, 1200);

    const onEnd = () => { setPlaying(false); setLine(-1); i.currentTime = 0; if (visible.current) i.play().catch(() => {}); };
    const onTime = () => {
      let n = -1;
      HERO_LINES.forEach((l, k) => { if (v.currentTime >= l.at) n = k; });
      setLine(n);
    };
    v.addEventListener("ended", onEnd);
    v.addEventListener("timeupdate", onTime);

    const unlock = () => {
      if (wantSound.current && v.muted && !v.paused) { v.muted = false; setSoundOn(true); setBlocked(false); }
      ["pointerdown", "keydown", "touchend"].forEach((e) => removeEventListener(e, unlock));
    };
    ["pointerdown", "keydown", "touchend"].forEach((e) => addEventListener(e, unlock));

    // Pause (and silence) when < 35 % of the hero is visible; resume on return.
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.intersectionRatio >= 0.35;
      const cur = v.ended || v.paused && v.currentTime === 0 ? i : v;
      visible.current ? cur.play().catch(() => {}) : (i.pause(), v.pause());
    }, { threshold: [0, 0.35, 1] });
    if (sec.current) io.observe(sec.current);

    return () => {
      clearTimeout(t); io.disconnect();
      v.removeEventListener("ended", onEnd); v.removeEventListener("timeupdate", onTime);
      ["pointerdown", "keydown", "touchend"].forEach((e) => removeEventListener(e, unlock));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = intro.current!;
    if (soundOn) { v.muted = true; wantSound.current = false; setSoundOn(false); return; }
    wantSound.current = true;
    if (!playing) return startIntro();
    v.muted = false; setSoundOn(true); setBlocked(false);
  };

  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); scrollToTarget(id); };
  const caption = playing && !soundOn && line >= 0 ? HERO_LINES[line].text : "";

  return (
    <section id="home" ref={sec} className="hr" aria-labelledby="hr-title">
      <style>{`
        .hr{position:relative;height:100svh;min-height:640px;overflow:hidden;display:flex;align-items:center}
        .hr-media{position:absolute;top:0;bottom:0;right:0;width:78%;animation:hr-zoom 2.4s var(--ease) both}
        .hr-media img,.hr-media video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%;transition:opacity .25s linear}
        .hr-media video.off{opacity:0}
        .hr-media::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,var(--paper) 0%,rgba(11,11,12,.85) 14%,rgba(11,11,12,0) 42%),linear-gradient(0deg,rgba(11,11,12,.7),transparent 20%)}
        .hr-cap{position:absolute;z-index:2;left:30%;right:6%;top:clamp(88px,12vh,130px);display:flex;justify-content:center;pointer-events:none}
        .hr-cap p{max-width:440px;background:rgba(22,22,24,.86);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid var(--line);border-radius:18px 18px 18px 4px;padding:12px 16px;font-size:15px;line-height:1.4;animation:hr-pop .45s var(--ease)}
        .hr-cap p::before{content:"● ";color:var(--accent);font-size:10px;vertical-align:2px}
        .hr-copy{position:relative;z-index:1;width:100%}
        .hr-in{max-width:min(600px,42vw)}
        .hr-kick{margin-bottom:18px}
        .hr-name{font-family:var(--f-serif),serif;font-weight:400;font-size:clamp(72px,10vw,168px);line-height:.86;letter-spacing:-.035em}
        .hr-tag{margin-top:22px;font-size:clamp(26px,2.9vw,44px);font-weight:700;letter-spacing:-.04em;line-height:1.05}
        .hr-tag em{font-family:var(--f-serif),serif;font-weight:400;color:var(--accent)}
        .hr-desc{margin-top:18px;color:var(--ink-2);max-width:470px}
        .hr-meta{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:22px}
        .hr-meta span{display:inline-flex;align-items:center;gap:8px}
        .hr-live{width:7px;height:7px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 0 rgba(242,242,238,.4);animation:hr-live 2s infinite}
        .hr .btns{margin-top:28px}
        .hr-extra{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-top:22px}
        .hr-soc{display:flex;gap:8px}
        .hr-soc a{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:var(--ink-2);background:rgba(22,22,24,.7);box-shadow:inset 0 0 0 1px rgba(242,242,238,.18);transition:background .3s,color .3s,transform .35s var(--ease)}
        .hr-soc a:hover{background:var(--accent);color:var(--on-ink);transform:translateY(-2px)}
        .hr-life{display:flex;align-items:center;gap:12px;padding:6px 16px 6px 6px;border-radius:99px;background:rgba(22,22,24,.7);box-shadow:inset 0 0 0 1px rgba(242,242,238,.18);transition:box-shadow .3s}
        .hr-life:hover{box-shadow:inset 0 0 0 1px var(--accent)}
        .hr-life img{width:44px;height:44px;border-radius:50%;object-fit:cover}
        .hr-life b{display:block;font-size:14px;font-weight:600}
        .hr-life i{display:block;font-style:normal;font-size:12px;color:var(--mute)}
        .hr-life em{font-style:normal;color:var(--accent);transition:transform .3s var(--ease)}
        .hr-life:hover em{transform:translateX(3px)}
        .hr-ctl{position:absolute;right:var(--gutter);bottom:clamp(24px,6vh,56px);z-index:2;display:flex;align-items:center;gap:10px}
        .hr-again{height:40px;padding:0 16px;border-radius:99px;background:rgba(22,22,24,.8);backdrop-filter:blur(10px);box-shadow:inset 0 0 0 1px rgba(242,242,238,.2);font-size:14px;animation:hr-pop .45s var(--ease)}
        .hr-again:hover{background:var(--ink);color:var(--on-ink)}
        .hr-snd{position:relative;width:46px;height:46px;border-radius:50%;background:var(--accent);color:var(--on-ink);display:grid;place-items:center;transition:transform .35s var(--ease)}
        .hr-snd:hover{transform:scale(1.06)}
        .hr-snd.ping::after{content:"";position:absolute;inset:-6px;border-radius:50%;box-shadow:0 0 0 1.5px var(--accent);animation:hr-ping 1.8s var(--ease) infinite}
        /* CSS-only entrance: the hero must never wait for JS to become visible */
        .hr-up{animation:hr-rise .9s var(--ease) both;animation-delay:calc(.15s + var(--i,0) * 90ms)}
        @keyframes hr-rise{from{opacity:0;transform:translateY(24px)}}
        @keyframes hr-ping{0%{transform:scale(.85);opacity:.9}100%{transform:scale(1.5);opacity:0}}
        @keyframes hr-live{70%{box-shadow:0 0 0 7px rgba(242,242,238,0)}100%{box-shadow:0 0 0 0 rgba(242,242,238,0)}}
        @keyframes hr-zoom{from{transform:scale(1.06);opacity:0}}
        @keyframes hr-pop{from{opacity:0;transform:translateY(8px) scale(.97)}}
        @media (max-width:860px){
          .hr{height:auto;min-height:0;flex-direction:column;align-items:stretch;padding-top:76px}
          .hr-media{position:relative;inset:auto;width:auto;height:56svh;margin:0 var(--gutter);border-radius:24px;overflow:hidden}
          .hr-media::after{display:none}
          .hr-cap{left:calc(var(--gutter) + 12px);right:calc(var(--gutter) + 12px);top:90px}
          .hr-cap p{font-size:13.5px}
          .hr-in{max-width:none;padding:28px 0 48px}
          .hr-ctl{top:calc(76px + 56svh - 62px);bottom:auto;right:calc(var(--gutter) + 14px)}
        }
      `}</style>
      <div className="hr-media">
        {HERO_VIDEO ? (
          <>
            <video ref={idle} className={playing ? "off" : ""} muted loop playsInline preload="auto" poster="/hero/poster.webp" aria-hidden>
              <source src="/hero/idle.webm" type="video/webm" />
              <source src="/hero/idle.mp4" type="video/mp4" />
            </video>
            <video ref={intro} className={playing ? "" : "off"} muted playsInline preload="auto" aria-label={`3D avatar of ${PROFILE.name} standing up from his desk and introducing himself`}>
              <source src="/hero/intro.webm" type="video/webm" />
              <source src="/hero/intro.mp4" type="video/mp4" />
            </video>
          </>
        ) : (
          // ponytail: still poster until the clips are stitched (see README → Hero video)
          <img src="/hero/poster.webp" alt={`3D avatar of ${PROFILE.name} working at his desk`} />
        )}
      </div>
      {caption && <div className="hr-cap" aria-hidden><p key={line}>{caption}</p></div>}
      <p className="sr" aria-live="polite">{caption}</p>
      <div className="hr-copy">
        <div className="wrap">
          <div className="hr-in">
            <p className="mono hr-kick hr-up">{"// "}{PROFILE.headline} {PROFILE.headlineAccent.replace(".", "")}</p>
            <h1 className="hr-name hr-up" id="hr-title" style={{ "--i": 1 } as React.CSSProperties}>{PROFILE.first}</h1>
            <p className="hr-tag hr-up" style={{ "--i": 2 } as React.CSSProperties}>Turning messy data into clear <em>recommendations.</em></p>
            <p className="hr-desc hr-up" style={{ "--i": 3 } as React.CSSProperties}>{PROFILE.heroDesc}</p>
            <p className="mono hr-meta hr-up" style={{ "--i": 4 } as React.CSSProperties}>
              <span>{PROFILE.location}</span>
              <span><i className="hr-live" aria-hidden />Open to analyst roles</span>
              <span>{PROFILE.stack}</span>
            </p>
            <div className="btns hr-up" style={{ "--i": 5 } as React.CSSProperties}>
              <a className="btn btn-1" href="#work" onClick={go("work")}>Explore work</a>
              <a className="btn btn-2" href="#contact" onClick={go("contact")}>Let&apos;s talk</a>
              <a className="btn btn-2" href={PROFILE.resume} download>Résumé ↓</a>
            </div>
            <div className="hr-extra hr-up" style={{ "--i": 6 } as React.CSSProperties}>
              <nav className="hr-soc" aria-label="Social profiles">
                {SOCIALS.map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} title={s.name}><SocialIcon name={s.icon} /></a>
                ))}
              </nav>
              <Link href="/life-outside-work" className="hr-life">
                <img src={LIFE.hero.src} alt="" width={44} height={44} />
                <span><b>Life outside work</b><i>Travel · flying · scuba · photos</i></span>
                <em aria-hidden>→</em>
              </Link>
            </div>
          </div>
        </div>
      </div>
      {HERO_VIDEO && (
        <div className="hr-ctl">
          {!playing && <button className="hr-again" onClick={(e) => { e.stopPropagation(); wantSound.current = true; startIntro(); }}>Say hi again</button>}
          <button className={`hr-snd${blocked && playing ? " ping" : ""}`} onClick={toggle} aria-label={soundOn ? "Mute intro" : "Play intro with sound"} aria-pressed={soundOn}>
            {soundOn ? (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><rect x="2" y="1" width="3.5" height="12" rx="1" fill="currentColor" /><rect x="8.5" y="1" width="3.5" height="12" rx="1" fill="currentColor" /></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M3 1.5v11l9.5-5.5z" fill="currentColor" /></svg>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
