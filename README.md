# Nikhil Gupta — Talking-Video Portfolio

```
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
```

All content lives in `src/lib/data.ts`, taken from `Nikhil_Gupta_Resume.docx`.

| # | Section | Component | Motion |
|---|---|---|---|
| — | Hero | `hero/Hero.tsx` | looping talking video, sound unlock, pause off-screen |
| 01 | About | `sections/About.tsx` | lanyard ID card: pendulum swing, 3D flip |
| 02 | Skills | `sections/Skills.tsx` | periodic table, diagonal wave, inspector |
| 03 | Work | `sections/Work.tsx` | expanding accordion, clip-path mini-UIs |
| 04 | Experience | `sections/Experience.tsx` | scroll-drawn timeline |
| 05 | Achievements | `sections/Achievements.tsx` | pinned horizontal track, count-up |
| 06 | Contact | `sections/Contact.tsx` | letter hop, copy email, spinning badge |

There's no Certifications section because the résumé lists none.

## Hero video

1. Generate the 3D character image and the intro video (steps 1–2 of `References/TALKING-VIDEO PORTFOLIO.pdf`).
2. `python scripts/build-hero-assets.py intro.mp4 --crop 800:1000:<x>:80 --photo <photo>` (needs ffmpeg + numpy).
3. Set `HERO_VIDEO = true` in `src/lib/data.ts`.

Until then, the hero shows `public/portrait-bust.webp`.

## Logos

Next.js, Supabase, ClickUp and Claude marks come from [simple-icons](https://simpleicons.org) (CC0). Python, MySQL, Tableau, Power BI, Excel and HubSpot SVGs in `public/logos` were carried over from the previous site. They remain trademarks of their owners. Concept icons are original line drawings.
