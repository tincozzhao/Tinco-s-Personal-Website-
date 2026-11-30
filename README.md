# Tinco's World

Tinco Zhao's personal website: a sunny, glossy Frutiger Aero "little digital
world" (think 2009: Vista glass, bubbles, green hills and water). Built with
Next.js (static export), TypeScript, CSS Modules and GSAP.

## Editing the content

All text, links and photo paths live in **`src/content/siteContent.ts`**.

Photos live in `public/images/photos/` as optimized `.webp` files. Each one has
a small `-sm.webp` twin (640px) used for thumbnails. To add a photo:

1. Export it at about 1600px on the long edge as `my-photo.webp`, plus a 640px
   copy named `my-photo-sm.webp`.
2. Put both in `public/images/photos/`.
3. Point a `path` in `siteContent.ts` at `/images/photos/my-photo.webp`.

Extra photos that should only appear in the Photo Gallery go in `album`.
The full-resolution originals are kept in `originals/` (not deployed).

## How the site is put together

| File | What it does |
| --- | --- |
| `src/components/aero/AeroWorld.tsx` | Page composition, welcome screen, section tracking, GSAP animations |
| `src/components/aero/AeroBackground.tsx` | The animated world: sky, sun, clouds, hills, lake, bubbles. It slowly sinks underwater as you scroll |
| `src/components/aero/Aero.tsx` | Reusable pieces: `GlassPanel`, `GlossyButton`, `GlossyLink`, `AeroWindow`, `AeroDialog`, `GlossTag`, `MonogramOrb`, `GlossyPhoto` |
| `src/components/aero/AeroIcon.tsx` | Hand-drawn glossy SVG icons (no image files) |
| `src/components/aero/Sections.tsx` | Nav bar, homepage, chapters, projects, contact, taskbar |
| `src/components/aero/Photos.tsx` | Photo viewer, photo gallery grid and full-size lightbox |
| `src/components/aero/Clock.tsx` | The live clock gadget |

Everything respects `prefers-reduced-motion`: the scenery stops moving and
animations are switched off.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build   # static site in out/
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/`.
