import { SKILLS } from "@/lib/data";
import { SectionHead } from "@/components/ui/SectionHead";
import { TechLogo } from "@/components/ui/TechLogo";

export function Skills() {
  return (
    <section id="skills" className="sec" aria-labelledby="skills-h">
      <SectionHead n="02" label="Toolkit" title="Skills &" accent="tools." id="skills-h" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24, marginTop: 48 }}>
        {SKILLS.map((group) => (
          <div key={group.category} className="rv" style={{ padding: "24px", background: "var(--line)", borderRadius: "var(--r)", border: "1px solid var(--line)" }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 16, fontFamily: "var(--f-mono)" }}>
              {group.category}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {group.items.map((item) => (
                <span key={item} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "rgba(255,255,255,.04)", borderRadius: 6, fontSize: 13 }}>
                  <TechLogo name={item.toLowerCase().replace(/\s+/g, "")} size={16} />
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
