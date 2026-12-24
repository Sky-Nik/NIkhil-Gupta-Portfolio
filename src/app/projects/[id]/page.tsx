import { PROJECTS } from "@/lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = PROJECTS.find((p) => p.id === params.id);
  if (!project) notFound();
  return (
    <main style={{ padding: "120px var(--gutter) 80px", maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ fontSize: "clamp(32px, 5vw, 64px)", fontWeight: 700, letterSpacing: "-.03em", marginBottom: 24 }}>{project.title}</h1>
      <p style={{ fontSize: 18, color: "var(--muted)", lineHeight: 1.7 }}>{project.summary}</p>
    </main>
  );
}
