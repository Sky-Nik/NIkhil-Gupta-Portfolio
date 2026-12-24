import { siGithub, siInstagram, siMedium, siYoutube } from "simple-icons";

// Monochrome marks so they sit quietly on the dark theme; they light up on hover via CSS.
const PATHS: Record<string, string> = {
  github: siGithub.path,
  youtube: siYoutube.path,
  instagram: siInstagram.path,
  medium: siMedium.path,
  // ponytail: simple-icons dropped LinkedIn, so this is a plain "in" glyph.
  linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z",
};

export function SocialIcon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}
