import { siClaude, siClickup, siNextdotjs, siSupabase } from "simple-icons";

type Brand = { src: string; color: string } | { path: string; color: string };

// Real brand marks. Local SVGs carried over from the existing site; the rest are simple-icons (CC0).
const BRAND: Record<string, Brand> = {
  python: { src: "/logos/python.svg", color: "#3776ab" },
  mysql: { src: "/logos/mysql.svg", color: "#4479a1" },
  tableau: { src: "/logos/tableau.svg", color: "#e97627" },
  powerbi: { src: "/logos/powerbi.svg", color: "#f2c811" },
  excel: { src: "/logos/excel.svg", color: "#217346" },
  hubspot: { src: "/logos/hubspot.svg", color: "#ff7a59" },
  nextjs: { path: siNextdotjs.path, color: "#f2f2ee" },
  supabase: { path: siSupabase.path, color: `#${siSupabase.hex}` },
  clickup: { path: siClickup.path, color: `#${siClickup.hex}` },
  claude: { path: siClaude.path, color: `#${siClaude.hex}` },
};

// Thin line icons (24×24, stroke) for concepts and tools without an official mark here.
const CONCEPT: Record<string, string> = {
  sql: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  etl: "M3 6h5v4H3zM16 14h5v4h-5zM9.5 9.5h5v5h-5zM8 8h1.5M14.5 14H16M5.5 10v6h4M18.5 14V8h-4",
  powerquery: "M4 5h16M7 10h10M10 15h4M12 15v5",
  slides: "M3 4h18v12H3zM12 16v4M8 20h8M7 12l3-3 2 2 4-4",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  scrape: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5",
  regression: "M3 20h18M3 20V3M5 17c4 0 5-11 9-11 3 0 4 3 6 3M7 15h.01M11 9h.01M15 7h.01M18 10h.01",
  predict: "M3 17l5-5 4 3 8-9M15 6h5v5",
  warehouse: "M3 10l9-6 9 6v10H3zM7 20v-6h10v6M7 17h10",
  requirements: "M8 4h8v3H8zM6 5H4v16h16V5h-2M8 12h8M8 16h5",
  forecast: "M3 20h18M5 16l4-4 3 2 4-5 3 2M16 4l3 3-3 3",
  agent: "M5 9h14v10H5zM12 9V5M9 14h.01M15 14h.01M3 13v3M21 13v3M12 3.5a1.5 1.5 0 1 1 0 3",
  sprint: "M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4M12 8v4l3 2",
  pricing: "M3 12V4h8l10 10-8 8zM7.5 8h.01",
  network: "M5 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6.8 5.9l10.4 5.2M6.8 18.1l10.4-5.2",
  pie: "M12 3v9h9a9 9 0 1 1-9-9zM15 3.5A9 9 0 0 1 20.5 9H15z",
  mountain: "M3 20l6-10 4 6 3-4 5 8z",
};

export const isBrand = (key: string) => key in BRAND;
export const brandColor = (key: string) => (BRAND[key] ? BRAND[key].color : "#c6f45e");

export function TechLogo({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  const b = BRAND[name];
  if (b && "src" in b) return <img src={b.src} alt="" width={size} height={size} className={className} style={{ objectFit: "contain" }} />;
  if (b) return <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden fill={b.color}><path d={b.path} /></svg>;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
      <path d={CONCEPT[name] ?? CONCEPT.chart} />
    </svg>
  );
}
