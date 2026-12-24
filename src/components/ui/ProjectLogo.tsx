import { TechLogo } from "./TechLogo";

/** A project's mark in a rounded tile: its real logo when it has one, otherwise a line icon for the topic. */
export function ProjectLogo({ logo, size = 44 }: { logo: string; size?: number }) {
  return (
    <span className="pl-tile" style={{ width: size, height: size, borderRadius: size * 0.28 }} aria-hidden>
      {logo.startsWith("/")
        ? <img src={logo} alt="" width={size} height={size} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        : <TechLogo name={logo} size={Math.round(size * 0.55)} />}
    </span>
  );
}
