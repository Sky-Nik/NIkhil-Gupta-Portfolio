import { PATH } from "@/lib/data";
import { SectionHead } from "@/components/ui/SectionHead";

export function Experience() {
  return (
    <section id="experience" className="sec" aria-labelledby="exp-h">
      <SectionHead n="04" label="Career" title="My" accent="journey." id="exp-h" />
      <div style={{ maxWidth: 720, marginTop: 48, display: "flex", flexDirection: "column", gap: 32 }}>
        {PATH.map((item, i) => (
          <div key={i} className="rv" style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 24, paddingBottom: 32, borderBottom: i < PATH.length - 1 ? "1px solid var(--line)" : "none" }}>
            <p style={{ fontSize: 12, color: "var(--muted)", fontFamily: "var(--f-mono)", paddingTop: 4 }}>{item.period}</p>
            <div>
              <p style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>{item.role}</p>
              <p style={{ fontSize: 14, color: "var(--accent)", marginBottom: 12 }}>{item.company}</p>
              {item.bullets && (
                <ul style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
                  {item.bullets.map((b, j) => (
                    <li key={j} style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6 }}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
