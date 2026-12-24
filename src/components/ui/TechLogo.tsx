import { siClaude, siClickup, siNextdotjs, siSupabase } from "simple-icons";

type Brand = { src: string; color: string } | { path: string; color: string };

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

const CONCEPT: Record<string, string> = {
  sql: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  etl: "M3 6h5v4H3zM16 14h5v4h-5zM9.5 9.5h5v5h-5zM8 8h1.5M14.5 14H16M5.5 10v6h4M18.5 14V8h-4",
  powerquery: "M4 5h16M7 10h10M10 15h4M12 15v5",
  slides: "M3 4h18v12H3zM12 16v4M8 20h8M7 12l3-3 2 2 4-4",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  scrape: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5",
};

export function isRand(name: string): boolean {
  return !(name in BRAND) && !(name in CONCEPT);
}

export function brandColor(name: string): string {
  const b = BRAND[name];
  return b ? b.color : "#888";
}

export function TechLogo({ name, size = 20 }: { name: string; size?: number }) {
  const brand = BRAND[name];
  if (brand) {
    if ("src" in brand) {
      return <img src={brand.src} alt={name} width={size} height={size} style={{ width: size, height: size, objectFit: "contain" }} />;
    }
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill={brand.color} aria-hidden>
        <path d={brand.path} />
      </svg>
    );
  }
  const concept = CONCEPT[name];
  if (concept) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={concept} />
      </svg>
    );
  }
  return <span style={{ fontSize: size * 0.6, fontWeight: 600, opacity: 0.6 }}>{name.slice(0, 2).toUpperCase()}</span>;
}
