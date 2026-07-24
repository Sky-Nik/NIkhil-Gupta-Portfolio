"use client";

import { useEffect, useState } from "react";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Nikhil Gupta home">
        <img className="brand-mark" src="/logos/nikhil%20logo.png" alt="" />
        <span>NIKHIL GUPTA</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav className={menuOpen ? "nav-open" : ""} aria-label="Primary navigation">
        <a href="/#home" onClick={closeMenu}>
          Home
        </a>
        <a href="/#expertise" onClick={closeMenu}>
          Expertise
        </a>
        <a href="/projects" onClick={closeMenu}>
          Projects
        </a>
        <a href="/#about" onClick={closeMenu}>
          About
        </a>
        <a href="/#insights" onClick={closeMenu}>
          Insights
        </a>
        <a href="/#contact" onClick={closeMenu}>
          Contact
        </a>
      </nav>
      <a className="header-cta" href="mailto:nikhilgupta.au@gmail.com">
        Let&apos;s talk
      </a>
    </header>
  );
}
