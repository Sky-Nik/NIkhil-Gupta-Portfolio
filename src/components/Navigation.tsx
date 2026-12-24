"use client";
import { scrollToTarget } from "@/lib/scroll";

const links = [
  { href: "about", label: "About" },
  { href: "skills", label: "Skills" },
  { href: "work", label: "Work" },
  { href: "experience", label: "Experience" },
  { href: "achievements", label: "Achievements" },
  { href: "contact", label: "Contact" },
];

export function Navigation() {
  return (
    <nav className="nav" aria-label="Main navigation">
      <style>{`
        .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; display: flex; align-items: center; justify-content: space-between; padding: 20px var(--gutter); }
        .nav::before { content: ""; position: absolute; inset: 0; background: linear-gradient(to bottom, var(--bg) 0%, transparent 100%); pointer-events: none; }
        .nav-logo { font-weight: 700; letter-spacing: -.02em; font-size: 18px; position: relative; }
        .nav-links { display: flex; gap: 32px; list-style: none; position: relative; }
        .nav-links a { font-size: 13px; font-weight: 500; color: var(--muted); transition: color .2s; cursor: pointer; }
        .nav-links a:hover { color: var(--fg); }
        @media (max-width: 768px) { .nav-links { display: none; } }
      `}</style>
      <span className="nav-logo">NG</span>
      <ul className="nav-links">
        {links.map((l) => (
          <li key={l.href}>
            <a onClick={() => scrollToTarget(l.href)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && scrollToTarget(l.href)}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
