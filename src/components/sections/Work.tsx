import { PROJECTS } from "@/lib/data";
import { SectionHead } from "@/components/ui/SectionHead";
import { ProjectLogo } from "@/components/ui/ProjectLogo";

export function Work() {
  return (
    <section id="work" className="sec" aria-labelledby="work-h">
      <SectionHead n="03" label="Projects" title="Selected" accent="work." id="work-h" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24, marginTop: 48 }}>
        {PROJECTS.map((p) => (
          <article key={p.id} className="rv" style={{ padding: 24, background: "rgba(255,255,255,.03)", borderRadius: 16, border: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <ProjectLogo logo={p.logo} size={44} />
              <div>
                <p style={{ fontWeight: 600, fontSize: 15 }}>{p.title}</p>
                <p style={{ fontSize: 12, color: "var(--muted)" }}>{p.year}</p>
              </div>
            </div>
            <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6 }}>{p.summary}</p>
            {p.tags && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.tags.map((t) => (
                  <span key={t} style={{ fontSize: 11, padding: "3px 8px", background: "var(--line)", borderRadius: 4, fontFamily: "var(--f-mono)", color: "var(--muted)" }}>{t}</span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
