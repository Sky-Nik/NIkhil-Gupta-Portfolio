"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV, PROFILE } from "@/lib/data";
import { scrollToTarget, setScrollLocked } from "@/lib/scroll";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  const bar = useRef<HTMLDivElement>(null);
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    on();
    addEventListener("scroll", on, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id === "home" ? "" : e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["home", ...NAV.map((n) => n.id)].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { removeEventListener("scroll", on); io.disconnect(); };
  }, []);

  useLayoutEffect(() => {
    const measure = () => { const a = links.current[active]; setPill(a ? { x: a.offsetLeft, w: a.offsetWidth } : { x: 0, w: 0 }); };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    setScrollLocked(true);
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => { setScrollLocked(false); removeEventListener("keydown", k); };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); requestAnimationFrame(() => scrollToTarget(id)); };

  return (
    <>
      <style>{`
        .nv-bar{position:fixed;inset:0 0 auto;height:2px;background:var(--accent);transform-origin:0 50%;transform:scaleX(0);z-index:60}
        .nv{position:fixed;top:14px;left:0;right:0;z-index:50;pointer-events:none}
        .nv .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px}
        .nv-brand{display:flex;align-items:center;gap:12px;pointer-events:auto}
        .nv-mark{width:44px;height:44px;display:grid;place-items:center;transition:transform .8s var(--ease)}
        .nv-mark img{width:38px;height:38px}
        .nv-mark:hover{transform:rotate(360deg)}
        .nv-name{font-weight:600;letter-spacing:-.02em;transition:opacity .4s var(--ease),transform .4s var(--ease)}
        .is-scrolled .nv-name{opacity:0;transform:translateX(-8px)}
        .nv-links{position:relative;display:flex;padding:5px;border-radius:99px;pointer-events:auto;transition:background .4s var(--ease),box-shadow .4s var(--ease)}
        .is-scrolled .nv-links,.is-scrolled .nv-menu{background:rgba(22,22,24,.72);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px var(--line),0 10px 30px rgba(0,0,0,.06)}
        .nv-links a{position:relative;z-index:1;padding:9px 16px;border-radius:99px;font-size:14px;font-weight:500;color:var(--ink-2);transition:color .35s var(--ease)}
        .nv-links a[aria-current]{color:var(--on-ink)}
        .nv-pill{position:absolute;top:5px;bottom:5px;left:0;border-radius:99px;background:var(--accent);transition:transform .55s var(--ease),width .55s var(--ease),opacity .3s}
        .nv-menu{display:none;pointer-events:auto;height:44px;padding:0 20px;border-radius:99px;font-weight:500;box-shadow:inset 0 0 0 1px var(--line)}
        .nv-ov{position:fixed;inset:0;z-index:55;background:var(--paper);clip-path:circle(0% at calc(100% - 50px) 36px);transition:clip-path .8s var(--ease);visibility:hidden;display:flex;flex-direction:column;padding:96px var(--gutter) 40px}
        .nv-ov.open{clip-path:circle(150% at calc(100% - 50px) 36px);visibility:visible}
        .nv-ov a{display:flex;gap:14px;align-items:baseline;font-size:clamp(40px,12vw,64px);font-weight:700;letter-spacing:-.045em;line-height:1.1;opacity:0;transform:translateY(30px);transition:opacity .6s var(--ease),transform .6s var(--ease)}
        .nv-ov.open a{opacity:1;transform:none;transition-delay:calc(.15s + var(--i)*60ms)}
        .nv-ov a span{font:500 13px var(--f-mono),monospace;color:var(--mute)}
        .nv-x{position:absolute;top:14px;right:var(--gutter);height:44px;padding:0 20px;border-radius:99px;box-shadow:inset 0 0 0 1px var(--ink);font-weight:500}
        @media (max-width:860px){.nv-links{display:none}.nv-menu{display:block}}
      `}</style>
      <div className="nv-bar" ref={bar} aria-hidden />
      <nav className={`nv${scrolled ? " is-scrolled" : ""}`} aria-label="Primary">
        <div className="wrap">
          <a href="#home" className="nv-brand" onClick={go("home")} aria-label={`${PROFILE.name}, back to top`}>
            <span className="nv-mark"><img src="/logos/Nikhil-Mark-Dark.svg" alt="" width={38} height={38} /></span>
            <span className="nv-name">{PROFILE.name}</span>
          </a>
          <div className="nv-links">
            <span className="nv-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w, opacity: pill.w ? 1 : 0 }} aria-hidden />
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} ref={(el) => { links.current[n.id] = el; }} onClick={go(n.id)} aria-current={active === n.id ? "true" : undefined}>
                {n.label}
              </a>
            ))}
          </div>
          <button className="nv-menu" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="nv-ov">Menu</button>
        </div>
      </nav>
      <div id="nv-ov" className={`nv-ov${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open}>
        <button className="nv-x" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Close</button>
        {NAV.map((n, i) => (
          <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} style={{ "--i": i } as React.CSSProperties} tabIndex={open ? 0 : -1}>
            <span>0{i + 1}</span>{n.label}
          </a>
        ))}
      </div>
    </>
  );
}
