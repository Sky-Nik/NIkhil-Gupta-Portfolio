import { ACHIEVEMENTS } from "@/lib/data";
import { SectionHead } from "@/components/ui/SectionHead";

export function Achievements() {
  return (
    <section id="achievements" className="sec" aria-labelledby="ach-h">
      <SectionHead n="05" label="Recognition" title="Awards &" accent="achievements." id="ach-h" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24, marginTop: 48 }}>
        {ACHIEVEMENTS.map((a, i) => (
          <div key={i} className="rv" style={{ padding: 24, background: "rgba(255,255,255,.03)", borderRadius: 16, border: "1px solid var(--line)" }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent)", fontFamily: "var(--f-mono)", marginBottom: 12 }}>{a.year}</p>
            <p style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>{a.title}</p>
            {a.org && <p style={{ fontSize: 13, color: "var(--muted)" }}>{a.org}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
