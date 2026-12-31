'use client'

import SmartImage from '@/components/ui/SmartImage'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, X } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import { GALLERY_CATEGORIES, GALLERY_ITEMS, GalleryCategory } from '@/data/gallery'
import { ensureGsapRegistered, setupEditorialReveal } from '@/lib/animations'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

export default function FarmGallery() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [category, setCategory] = useState<GalleryCategory>('All')
  const [showAll, setShowAll] = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const touchStartXRef = useRef<number | null>(null)
  const touchStartYRef = useRef<number | null>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const { gsap } = ensureGsapRegistered()
    let stopReveal: (() => void) | undefined
    const ctx = gsap.context(() => {
      stopReveal = setupEditorialReveal(el, { y: 22, stagger: 0.05 })
    }, el)
    return () => {
      stopReveal?.()
      ctx.revert()
    }
  }, [])

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (lightboxIdx !== null) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [lightboxIdx])

  const items = useMemo(() => {
    const base =
      category === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === category)
    return category === 'All' && !showAll ? base.slice(0, 6) : base
  }, [category, showAll])

  const stepLightbox = useCallback(
    (delta: number) => {
      if (lightboxIdx === null || !items.length) return
      setLightboxIdx((lightboxIdx + delta + items.length) % items.length)
    },
    [lightboxIdx, items.length]
  )

  useEffect(() => {
    if (lightboxIdx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') stepLightbox(1)
      if (e.key === 'ArrowLeft') stepLightbox(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx, stepLightbox])

  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX
    touchStartYRef.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) {
        stepLightbox(-1)
      } else {
        stepLightbox(1)
      }
    }
    touchStartXRef.current = null
    touchStartYRef.current = null
  }

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative bg-cream-50 text-ink-900 py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <SectionHeading
            theme="light"
            eyebrow="Captured On Farm"
            title="Scenes from Nooluvally Tanks"
            subtitle="Explore authentic macro portraits, green breeding ponds, and vigorous schools inside Midhula Farm Hut."
          />

          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(cat)
                    setLightboxIdx(null)
                  }}
                  className={cn(
                    'rounded-full px-4 py-2 text-xs font-semibold transition-all border',
                    active
                      ? 'bg-forest-900 text-white border-forest-900 shadow-sm'
                      : 'bg-white/75 text-ink-700 border-ink-900/12 hover:border-forest-700/40'
                  )}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Staggered Editorial Masonry Grid */}
        <div
          data-reveal
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
        >
          {items.map((item, idx) => {
            const tall = idx % 3 === 0
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={cn(
                  'group relative w-full overflow-hidden rounded-3xl bg-forest-950 text-left border border-ink-900/10 shadow-[0_14px_34px_rgba(7,38,28,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-500',
                  tall ? 'aspect-[4/4.6] sm:aspect-[4/4.4]' : 'aspect-[4/3.6] sm:aspect-[4/4.4]'
                )}
              >
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                  className="object-cover transition-all duration-700 ease-out group-hover:scale-108"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                />
                <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                  <Maximize2 size={15} />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-lime-300">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-cream-100/80 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {category === 'All' && GALLERY_ITEMS.length > 6 && (
          <div data-reveal className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-full border border-forest-900/20 bg-white hover:bg-forest-900 hover:text-white text-forest-900 font-semibold text-sm px-7 py-3 transition-colors"
            >
              {showAll
                ? 'Show Fewer Scenes'
                : `View All ${GALLERY_ITEMS.length} Gallery Scenes`}
            </button>
          </div>
        )}
      </div>

      {/* Fully Responsive Accessible Lightbox */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-[#041812]/95 backdrop-blur-xl flex flex-col items-center justify-center p-2 sm:p-4 md:p-6 select-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex flex-col w-full max-w-5xl h-full max-h-[96dvh] sm:max-h-[92vh] rounded-2xl sm:rounded-3xl bg-[#041812] border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Top Lightbox Header Bar */}
            <div className="shrink-0 h-13 sm:h-16 px-4 sm:px-6 bg-[#07261C]/95 border-b border-white/10 flex items-center justify-between text-white z-20">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="rounded-full bg-lime-400/20 border border-lime-400/40 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-lime-300">
                  {activeItem.category}
                </span>
                <span className="text-xs sm:text-sm text-cream-200/70 font-mono font-medium">
                  {lightboxIdx + 1} / {items.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden md:inline text-[11px] text-cream-200/50">
                  Use ← → keys or swipe
                </span>
                <button
                  type="button"
                  aria-label="Close image popup"
                  onClick={() => setLightboxIdx(null)}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-lime-400 hover:text-forest-950 text-white flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Central Image Showcase Area */}
            <div className="relative flex-1 min-h-0 w-full flex items-center justify-center bg-black/60 p-2 sm:p-4 md:p-6 overflow-hidden">
              {/* Prev Overlay Button */}
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => stepLightbox(-1)}
                className="absolute left-2 sm:left-4 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-forest-950/80 hover:bg-lime-400 hover:text-forest-950 text-white border border-white/20 flex items-center justify-center shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Next Overlay Button */}
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => stepLightbox(1)}
                className="absolute right-2 sm:right-4 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-forest-950/80 hover:bg-lime-400 hover:text-forest-950 text-white border border-white/20 flex items-center justify-center shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
              >
                <ChevronRight size={20} />
              </button>

              <div className="relative w-full h-full max-h-full max-w-full flex items-center justify-center">
                <SmartImage
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1200px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Bottom Caption & Action Bar */}
            <div className="shrink-0 p-3.5 sm:p-5 bg-forest-900/95 backdrop-blur-md border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white overflow-y-auto max-h-[35vh]">
              <div className="min-w-0 pr-2">
                <h3 className="font-serif text-lg sm:text-2xl font-semibold leading-tight text-white truncate sm:text-wrap">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-cream-100/85 leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {activeItem.caption}
                </p>
                <p className="mt-1 text-[11px] text-lime-400/80">
                  Authentic On-Site Photo · Midhula Farm Hut, Thrissur
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
                <a
                  href={buildWhatsAppUrl(
                    `Hi Midhun, I am looking at your farm photo "${activeItem.title}" on the Midhula Farm Hut website. Please share availability and pricing details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_6px_20px_rgba(164,232,78,0.25)]"
                >
                  <MessageCircle size={15} />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
