# Midhula Farm Hut — Client Handover Document

**Project:** Midhula Farm Hut Official Website  
**Location:** Nooluvally, Mupliyam – Chembuchira Road, Chembuchira, Thrissur, Kerala 680684, India  
**Founder / Primary Contact:** Midhun (`+91 81291 20437` / `+91 86064 28768` · `midhulafarmhut@gmail.com`)  
**Target Live URL:** `https://midhula-fish-farm.vercel.app`  
**Repository:** `https://github.com/AbhinavKV369/midula_fish_farm` (`main`)

---

## 1. Delivered Features & Sections
- **Branded Preloader (`SiteLoader`)**: Circular official logo medallion with SVG progress ring, `000%–100%` counter, scroll lock while active, smooth curtain-lift exit, and `prefers-reduced-motion` support.
- **Fixed Navigation (`Navbar`)**: Solid forest-green fixed header, active section highlighting, opaque `Our Fish` category filter dropdown, scroll hairline indicator, and full-screen mobile menu drawer.
- **Full-Screen Hero (`HeroExperience`)**: Desktop scroll-linked 120-frame underwater canvas + mobile looping video, high-contrast intro card, primary CTAs, and 4 verified metric tiles (`91.2K+` YouTube, `28.7K+` Instagram, `4.7★` Google Maps, `Pan-India`).
- **About & Farm Story (`FarmIntroduction`)**: Founder details, Thrissur location, retail/wholesale value props, animated verified counters, authentic outdoor tank photo, and official farm seal.
- **Ecosystem Explorer (`AquaticWorld`)**: Interactive 3-pillar showcase (*Our Fish*, *Baby Fish*, *Fish Breeding*).
- **Species Catalog (`OurFishSection` & `FishCard`)**: 16 varieties across 5 categories (`Community`, `Cichlids`, `Guppies`, `Crustaceans`, `Others`) with category filtering, expand/collapse toggle, and accessible care/detail modal containing direct variety-specific WhatsApp enquiry links.
- **Fry Nursery (`BabyFishExperience`)**: Nursery standards, authentic fry shoal photo, and Platinum Dumbo Guppy macro inset.
- **4-Step Breeding Workflow (`BreedingJourney`)**: Interactive stage cards (`01`–`04`) with clear status pills, on-photo Prev/Next arrows, touch swipe, and named stage navigation buttons.
- **Farm Gallery & Lightbox (`FarmGallery`)**: 9 authentic farm scenes with category filters, responsive full-screen lightbox (`100dvh`), keyboard `←` / `→` / `Esc`, mobile swipe, and direct WhatsApp enquiry.
- **Trust, Reviews & Shipping (`WhyChooseUs`)**: Real verified ratings (*Google Maps 4.7★ / 120+*, *Justdial 5.0★ / 121*, *Facebook 100% / 6*), oxygen-packing specs, tracking info, and DOA policy.
- **Footer & Quick Enquiry (`Footer`)**: Direct contact info, social links (YouTube, Instagram, Facebook, Justdial), navigation links, and quick WhatsApp enquiry form (`maxLength=140`).
- **Scroll Polish (`ScrollDepthRail` & `globals.css`)**: Custom ocean/forest-to-lime scrollbar, `scroll-padding-top: 84px`, `overscroll-behavior-y: none`, floating WhatsApp pill (hides over footer), and circular Scroll-to-Top button with live SVG progress ring.

## 2. Third-Party Services & Integrations
- **WhatsApp (`wa.me`)**: All enquiry buttons and the footer form open pre-filled WhatsApp chats directly with `+91 81291 20437`. No backend server or database is required.
- **External Links**: YouTube (`@Midhula_Farm_Hut`), Instagram (`@midhula_farm_hut`), Facebook (`MidhulaFarmHut`), Justdial listing.
- **Hosting**: Vercel (free/standard Next.js hosting connected to GitHub `main`).
- **Fonts**: Google Fonts (`Playfair Display`, `Plus Jakarta Sans`) self-hosted automatically by Next.js during build.

## 3. Client-Provided Assets
All imagery and video files are stored locally under `public/` and documented in `public/ASSET_MANIFEST.md`:
- Official circular logo (`public/images/logo/midhula-farm-hut-logo.jpg`)
- Underwater breeding tank hero video (`public/videos/hero/hero-underwater.mp4` + 120 WebP frames)
- Authentic farm photographs & YouTube thumbnails (`public/images/real-farm/`)

## 4. Known Limitations & Future Recommendations
- **Higher-Res Photos Needed (Optional):** `fish-angelfish.jpg`, `fish-betta.jpg`, and `fish-goldfish.jpg` are `134×102` crops from the original catalog sheet. Replacing them with full-resolution farm photos will further sharpen those 3 species cards.
- **No Backend CMS / Database:** Updating stock list, pricing, or adding new varieties requires editing `src/data/fish.ts`, `src/data/farm.ts`, or `src/data/gallery.ts` and pushing to `main`.
- **Canonical Domain:** `metadataBase`, `robots.txt`, `sitemap.xml`, and JSON-LD currently use `https://midhula-fish-farm.vercel.app`. If a custom domain (e.g., `midhulafarmhut.com`) is purchased later, update `SITE_URL` in `src/app/layout.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts`.
- **Local ESLint Note:** Running `npm run lint` locally on this Windows/OneDrive machine fails due to a corrupted `node_modules/es-abstract` installation; deleting `node_modules` and running a clean `npm install` restores local ESLint.
