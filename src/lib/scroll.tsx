"use client";
import Lenis from "lenis";
import { useEffect } from "react";
import { prefersReducedMotion } from "./hooks";

let lenis: Lenis | null = null;

export function scrollToTarget(target: string | number) {
  const el = typeof target === "number" ? target : document.getElementById(target);
  if (el === null) return;
  if (lenis) lenis.scrollTo(el as HTMLElement | number, { offset: 0, duration: 1.2 });
  else if (typeof el === "number") window.scrollTo({ top: el });
  else el.scrollIntoView();
}

export const setScrollLocked = (on: boolean) => {
  if (lenis) on ? lenis.stop() : lenis.start();
  document.documentElement.style.overflow = on ? "hidden" : "";
};

export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    lenis = new Lenis({ lerp: 0.1 });
    (window as unknown as { lenis: Lenis }).lenis = lenis; // handy for QA scripts
    let raf = requestAnimationFrame(function loop(t) { lenis?.raf(t); raf = requestAnimationFrame(loop); });
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); lenis = null; };
  }, []);
  return null;
}

/** Adds .is-in to every .rv / .rv-mask once it enters the viewport. */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll(".rv, .rv-mask").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
