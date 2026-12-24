import { PROFILE } from "@/lib/data";
import { SectionHead } from "@/components/ui/SectionHead";

export function About() {
  return (
    <section id="about" className="sec" aria-labelledby="about-h">
      <SectionHead n="01" label="About me" title="Who" accent="I am." id="about-h" />
      <div style={{ maxWidth: 720, marginTop: 48 }}>
        <p className="rv" style={{ fontSize: "clamp(16px, 2vw, 22px)", lineHeight: 1.7, color: "var(--muted)" }}>
          {PROFILE.resumeSummary}
        </p>
      </div>
    </section>
  );
}
