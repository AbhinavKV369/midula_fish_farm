# Midhula Farm Hut

Official website for **Midhula Farm Hut** — ornamental and edible fish breeder (retail & wholesale) in **Nooluvally, Chembuchira, Thrissur, Kerala**, with oxygen-packed Pan-India live courier delivery.

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript & React 18
- **Styling:** Tailwind CSS 3.4
- **Animation:** GSAP 3 + ScrollTrigger (with `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Fonts:** `Saira Condensed` via `next/font/google`

## Prerequisites
- Node.js `18.17+` (recommended `20 LTS`)
- npm `9+`

## Local Setup & Commands
```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Type check
npx tsc --noEmit

# Production build
npm run build

# Start production server
npm start
```

## Environment Configuration
No environment variables or secret API keys are required. All media assets are served locally from `public/`.

## Project Structure
```text
src/
  app/
    layout.tsx          # Metadata, Open Graph, Twitter, JSON-LD LocalBusiness, SiteLoader
    page.tsx            # Homepage composition
    globals.css         # Global styles, custom scrollbar, scroll-padding, reduced motion
    robots.ts           # Dynamic /robots.txt
    sitemap.ts          # Dynamic /sitemap.xml
    icon.jpg            # App favicon
  components/
    layout/             # Navbar, Footer
    sections/           # Hero, About, Ecosystem, Species, Nursery, Breeding, Gallery, Trust
    ui/                 # SiteLoader, ScrollDepthRail, FishCard, BrandMark, WaveDivider, Icons
  data/
    farm.ts             # Business info, breeding stages, shipping, ratings, social metrics
    fish.ts             # 16 fish & crustacean varieties
    gallery.ts          # 9 farm gallery scenes
  lib/
    animations.ts       # GSAP ScrollTrigger & IntersectionObserver helpers
    utils.ts            # buildWhatsAppUrl(), cn()
public/
  images/
    logo/               # Official Midhula Farm Hut circular medallion
    hero/               # Hero video poster frame
    real-farm/          # Authentic farm tanks, fish, and YouTube thumbnails
  videos/
    hero/               # Mobile hero video loop
    hero-frames/        # 120 WebP frames for desktop scroll-linked canvas
  ASSET_MANIFEST.md     # Asset provenance log
```

## Deployment (Vercel)
1. Push to `main` on `github.com/AbhinavKV369/midula_fish_farm`.
2. Import the repository at **https://vercel.com/new** with default Next.js settings (no env vars required).
3. Set the Project Name / custom domain to `midhula-fish-farm.vercel.app`.
4. Every subsequent push to `main` triggers an automatic production deploy.

## Important Notes
- Avoid committing a Windows-generated `package-lock.json` containing missing `version` fields for Linux optional bindings (`@unrs/resolver-binding-linux-*`), as Vercel builds on Linux.
- If `next dev` ever hangs inside a OneDrive-synced folder, stop stale `node` processes, delete `.next`, and re-run `npm run dev`.
