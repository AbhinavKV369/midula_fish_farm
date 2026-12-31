# Midhula Farm Hut — Final Release Checklist

## 1. Functional Verification
- [x] Fixed navbar stays locked on scroll; active link updates accurately
- [x] `Our Fish` dropdown is opaque, readable, and filters catalog categories
- [x] Mobile drawer opens/closes cleanly and locks background scroll
- [x] `SiteLoader` displays circular medallion + progress ring, locks scroll while active, exits smoothly
- [x] Hero underwater canvas/video renders cleanly with readable high-contrast intro card
- [x] All 16 fish varieties render, filter by category, expand/collapse, and open WhatsApp-linked care modals
- [x] Breeding journey stage selector, on-photo Prev/Next arrows, touch swipe, and named navigation buttons work
- [x] Gallery filters, responsive lightbox (`←`/`→`/`Esc`, mobile swipe), and WhatsApp CTA work
- [x] Verified ratings switcher toggles Google Maps, Justdial, and Facebook reviews
- [x] Footer quick WhatsApp form builds properly encoded `wa.me` links with input length limit
- [x] Scroll-to-Top button appears after hero, shows live progress ring, and smoothly scrolls to top

## 2. Responsive & Visual QA
- [x] Checked at desktop (`1440×900`) and mobile (`390×844`) viewports in browser
- [x] Zero horizontal overflow observed
- [x] Zero broken images (19/19 referenced local image files verified on disk)
- [x] Custom scrollbar, `scroll-padding-top: 84px`, and `overscroll-behavior-y: none` enabled
- [x] `prefers-reduced-motion` respected across loader, smooth scroll, and CSS animations

## 3. SEO & Metadata
- [x] Title, meta description, keywords, and `metadataBase` set in `src/app/layout.tsx`
- [x] Canonical URL configured (`/`)
- [x] Open Graph & Twitter card metadata configured with local logo image
- [x] `src/app/robots.ts` (`/robots.txt`) created
- [x] `src/app/sitemap.ts` (`/sitemap.xml`) created
- [x] `LocalBusiness` JSON-LD schema added using verified address, phone, hours, rating, and social URLs
- [x] Favicon configured (`src/app/icon.jpg` + `public/favicon.ico`)

## 4. Security & Code Quality
- [x] Zero hardcoded secrets, API keys, or `.env` leaks
- [x] Zero `console.log`, `eval(`, `innerHTML`, or `TODO`/`FIXME` leftovers in `src/`
- [x] All 13 external `target="_blank"` links include `rel="noopener noreferrer"`
- [x] `encodeURIComponent()` applied to all WhatsApp message query strings
- [x] HTTP security headers configured in `next.config.js` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`)
- [x] `npx tsc --noEmit` passed with **0 errors**
- [x] Production build (`npm run build`) passed (**exit code `0`**, 7/7 static pages, `165 kB` First Load JS on `/`)
- [ ] Local `npm run lint` — **BLOCKED** by corrupted `node_modules/es-abstract` inside OneDrive (resolved by deleting `node_modules` and running a clean `npm install`)

## 5. Deployment Readiness
- [x] Repository pushed to `github.com/AbhinavKV369/midula_fish_farm` (`main`)
- [x] Corrupted Windows `package-lock.json` removed so Vercel resolves clean Linux dependencies
- [ ] Confirm live deployment succeeds on `https://midhula-fish-farm.vercel.app`
- [ ] Client final sign-off on live URL
