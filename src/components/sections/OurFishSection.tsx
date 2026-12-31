'use client'

import SmartImage from '@/components/ui/SmartImage'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Droplets,
  Layers,
  MessageCircle,
  Thermometer,
  Truck,
  X,
} from 'lucide-react'
import FishCard from '@/components/ui/FishCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { FARM_INFO } from '@/data/farm'
import { FISH_CATEGORIES, FISH_SPECIES, FishCategory, FishSpecies } from '@/data/fish'
import { ensureGsapRegistered, setupEditorialReveal } from '@/lib/animations'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

export default function OurFishSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<FishCategory>('All')
  const [showAll, setShowAll] = useState(false)
  const [activeFish, setActiveFish] = useState<FishSpecies | null>(null)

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

  // Allow Navbar dropdown links to filter this section directly
  useEffect(() => {
    const handler = (e: Event) => {
      const cat = (e as CustomEvent<FishCategory>).detail
      if (cat && FISH_CATEGORIES.includes(cat)) {
        setSelectedCategory(cat)
        setShowAll(true)
      }
    }
    window.addEventListener('mfh:select-fish-category', handler)
    return () => window.removeEventListener('mfh:select-fish-category', handler)
  }, [])

  // Close modal with Escape and lock scroll
  useEffect(() => {
    if (!activeFish) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveFish(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [activeFish])

  const filtered = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? FISH_SPECIES
        : FISH_SPECIES.filter((f) => f.category === selectedCategory)
    return selectedCategory === 'All' && !showAll ? base.slice(0, 8) : base
  }, [selectedCategory, showAll])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: FISH_SPECIES.length }
    FISH_SPECIES.forEach((f) => {
      counts[f.category] = (counts[f.category] || 0) + 1
    })
    return counts
  }, [])

  return (
    <section
      id="fish"
      ref={sectionRef}
      className="relative bg-cream-50 text-ink-900 py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10"
        >
          <SectionHeading
            theme="light"
            eyebrow={`Stock Directory · ${FISH_SPECIES.length} Varieties`}
            title="Ornamental Fish &amp; Freshwater Crustaceans"
            subtitle="From peaceful community fish and guppies to jewel cichlids, dwarf shrimp, and crayfish — enquire directly on WhatsApp for current sizes and batch stock."
          />

          <div className="flex items-center gap-3 self-start lg:self-end rounded-2xl border border-ink-900/10 bg-white/80 px-4 py-2.5 text-xs text-ink-700">
            <Truck size={16} className="text-lime-700 shrink-0" />
            <span>Retail &amp; Wholesale · Pan-India Courier</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          data-reveal
          role="tablist"
          aria-label="Filter fish by category"
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          {FISH_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 border',
                  active
                    ? 'bg-forest-900 text-white border-forest-900 shadow-md'
                    : 'bg-white/75 text-ink-700 border-ink-900/12 hover:border-forest-700/40 hover:text-ink-900'
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-[10px] font-semibold',
                    active
                      ? 'bg-lime-400 text-forest-950'
                      : 'bg-cream-100 text-ink-700'
                  )}
                >
                  {categoryCounts[category] ?? 0}
                </span>
              </button>
            )
          })}
        </div>

        {/* Responsive Species Grid */}
        <div
          data-reveal
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
        >
          {filtered.map((fish) => (
            <FishCard key={fish.id} fish={fish} onSelect={setActiveFish} />
          ))}
        </div>

        {/* Expand Toggle for 'All' View */}
        {selectedCategory === 'All' && FISH_SPECIES.length > 8 && (
          <div data-reveal className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2.5 rounded-full border border-forest-900/20 bg-white hover:bg-forest-900 hover:text-white text-forest-900 font-semibold text-sm px-7 py-3.5 transition-all shadow-sm"
            >
              <Layers size={16} />
              <span>
                {showAll
                  ? 'Show Featured 8 Species'
                  : `View Complete Catalog (${FISH_SPECIES.length} Species)`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Fully Responsive Accessible Species Care Modal */}
      {activeFish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="fish-modal-title"
          onClick={() => setActiveFish(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-[#041812]/85 backdrop-blur-xl overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[94dvh] sm:max-h-[90vh] rounded-2xl sm:rounded-3xl overflow-hidden bg-ivory-50 text-ink-900 shadow-[0_24px_70px_rgba(0,0,0,0.6)] border border-white/20 flex flex-col md:grid md:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setActiveFish(null)}
              aria-label="Close species details"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-forest-950/80 text-white hover:bg-lime-400 hover:text-forest-950 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            >
              <X size={18} />
            </button>

            {/* Responsive Image Banner */}
            <div className="relative h-48 sm:h-64 md:h-full md:col-span-5 bg-forest-950 shrink-0">
              <SmartImage
                key={activeFish.id}
                src={activeFish.image}
                alt={activeFish.name}
                fill
                sizes="(max-width: 768px) 92vw, 320px"
                className="object-cover"
                priority
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent md:hidden"
              />
            </div>

            {/* Scrollable Content Container */}
            <div className="p-5 sm:p-6 md:p-7 md:col-span-7 flex flex-col justify-between gap-4 overflow-y-auto min-h-0">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-forest-900 text-lime-300 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]">
                    {activeFish.category}
                  </span>
                  <span className="text-xs italic text-ink-500">
                    {activeFish.scientificName}
                  </span>
                </div>

                <h3
                  id="fish-modal-title"
                  className="mt-2.5 font-serif text-2xl sm:text-3xl font-semibold text-ink-900 leading-tight"
                >
                  {activeFish.name}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-ink-700 leading-relaxed">
                  {activeFish.description}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 text-xs">
                  <div className="rounded-xl bg-white border border-ink-900/10 p-2.5 sm:p-3 shadow-xs">
                    <span className="inline-flex items-center gap-1.5 text-ink-500 font-medium text-[11px]">
                      <Thermometer size={13} className="text-lime-700" /> Care Level
                    </span>
                    <p className="mt-1 font-semibold text-ink-900 text-xs sm:text-sm">
                      {activeFish.careLevel}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-ink-900/10 p-2.5 sm:p-3 shadow-xs">
                    <span className="inline-flex items-center gap-1.5 text-ink-500 font-medium text-[11px]">
                      <Droplets size={13} className="text-lime-700" /> Temperament
                    </span>
                    <p className="mt-1 font-semibold text-ink-900 text-xs sm:text-sm">
                      {activeFish.temperament}
                    </p>
                  </div>
                </div>

                <div className="mt-3 rounded-xl bg-cream-100/90 border border-ink-900/5 px-3.5 py-2.5 text-xs text-ink-700">
                  <strong className="text-ink-900 font-semibold">Stock Note:</strong>{' '}
                  {activeFish.enquiryNote}
                </div>
              </div>

              <div className="pt-2 shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    `Hi Midhun, I'm interested in ordering ${activeFish.name} (${activeFish.category}) from Midhula Farm Hut. Please share retail/wholesale pricing and courier details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-forest-900 hover:bg-forest-800 text-white font-semibold text-sm px-5 py-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                >
                  <MessageCircle size={17} className="text-lime-300" />
                  <span>Ask Availability on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
