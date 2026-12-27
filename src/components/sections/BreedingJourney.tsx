'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, MousePointerClick } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import { BREEDING_STAGES } from '@/data/farm'
import { ensureGsapRegistered, setupEditorialReveal } from '@/lib/animations'
import { cn } from '@/lib/utils'

export default function BreedingJourney() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const touchStartXRef = useRef<number | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const { gsap } = ensureGsapRegistered()
    let stopReveal: (() => void) | undefined
    const ctx = gsap.context(() => {
      stopReveal = setupEditorialReveal(el, { y: 24, stagger: 0.06 })
    }, el)
    return () => {
      stopReveal?.()
      ctx.revert()
    }
  }, [])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? BREEDING_STAGES.length - 1 : prev - 1))
  }, [])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === BREEDING_STAGES.length - 1 ? 0 : prev + 1))
  }, [])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartXRef.current
    if (Math.abs(dx) > 40) {
      if (dx > 0) goPrev()
      else goNext()
    }
    touchStartXRef.current = null
  }

  const activeStage = BREEDING_STAGES[activeIndex]
  const nextStage = BREEDING_STAGES[(activeIndex + 1) % BREEDING_STAGES.length]
  const prevStage =
    BREEDING_STAGES[(activeIndex - 1 + BREEDING_STAGES.length) % BREEDING_STAGES.length]
  const progressRatio = (activeIndex / (BREEDING_STAGES.length - 1)) * 100

  return (
    <section
      id="breeding"
      ref={sectionRef}
      className="relative bg-forest-900 text-white py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="animate-caustic caustic-overlay pointer-events-none absolute inset-0 opacity-75"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <SectionHeading
            theme="dark"
            eyebrow="How We Raise Stock"
            title="Four Stages of Farm Breeding"
            subtitle="Explore each step of our care routine — from calm parent pairing and hatching to live artemia fry feeding and stock readiness."
          />

          {/* Clear interactive hint badge */}
          <div className="inline-flex items-center gap-2 self-start lg:self-end rounded-full bg-forest-950/80 border border-lime-400/35 px-4 py-2 text-xs font-medium text-lime-300 shrink-0">
            <MousePointerClick size={14} className="shrink-0" />
            <span>Select any stage below to preview</span>
          </div>
        </div>

        {/* Clear Interactive Stage Selector Grid */}
        <div data-reveal className="relative">
          {/* Desktop Connecting Progress Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[62px] left-[12.5%] right-[12.5%] h-[3px] rounded-full bg-white/15 overflow-hidden"
          >
            <div
              style={{ width: `${progressRatio}%` }}
              className="h-full bg-gradient-to-r from-aquatic-600 via-lime-500 to-lime-300 transition-all duration-500 ease-out"
            />
          </div>

          <div
            role="tablist"
            aria-label="Breeding workflow stages"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6"
          >
            {BREEDING_STAGES.map((stage, idx) => {
              const selected = idx === activeIndex
              const completed = idx < activeIndex
              return (
                <button
                  key={stage.step}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'group relative flex flex-col items-center text-center rounded-2xl sm:rounded-3xl p-4 sm:p-5 border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400',
                    selected
                      ? 'bg-forest-950/90 border-lime-400/70 shadow-[0_16px_44px_rgba(164,232,78,0.18)] -translate-y-1'
                      : 'bg-forest-950/40 border-white/12 hover:bg-forest-950/75 hover:border-lime-400/40 hover:-translate-y-0.5'
                  )}
                >
                  {/* Circular Thumbnail */}
                  <div
                    className={cn(
                      'relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 transition-all duration-300',
                      selected
                        ? 'bg-gradient-to-tr from-lime-400 to-emerald-300 scale-105 shadow-[0_0_28px_rgba(164,232,78,0.4)]'
                        : completed
                          ? 'bg-lime-400/45 group-hover:bg-lime-400/75'
                          : 'bg-white/20 group-hover:bg-lime-400/50'
                    )}
                  >
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-forest-950">
                      <Image
                        src={stage.image}
                        alt={stage.title}
                        fill
                        sizes="96px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <span
                      className={cn(
                        'absolute -top-1 -right-1 w-7 h-7 rounded-full text-[11px] font-bold flex items-center justify-center border-2 border-forest-900 transition-colors',
                        selected
                          ? 'bg-lime-400 text-forest-950'
                          : completed
                            ? 'bg-emerald-500 text-forest-950'
                            : 'bg-forest-800 text-lime-300 group-hover:bg-lime-400 group-hover:text-forest-950'
                      )}
                    >
                      {completed ? <Check size={13} strokeWidth={3} /> : stage.step}
                    </span>
                  </div>

                  {/* Single Clean Stage Title (no duplicate text) */}
                  <p
                    className={cn(
                      'mt-3.5 font-serif text-lg sm:text-xl font-semibold leading-snug transition-colors',
                      selected ? 'text-lime-300' : 'text-white group-hover:text-lime-200'
                    )}
                  >
                    {stage.title}
                  </p>

                  {/* Clear Action Status Pill */}
                  <span
                    className={cn(
                      'mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors',
                      selected
                        ? 'bg-lime-400 text-forest-950'
                        : completed
                          ? 'bg-emerald-400/20 text-emerald-300 group-hover:bg-lime-400/25 group-hover:text-lime-200'
                          : 'bg-white/10 text-cream-200/75 group-hover:bg-lime-400/25 group-hover:text-lime-200'
                    )}
                  >
                    {selected ? 'Viewing' : completed ? 'View Again' : 'Tap to View'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Stage Spotlight Panel with Direct Carousel Controls */}
        <div
          data-reveal
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-8 sm:mt-10 rounded-3xl border border-white/15 bg-forest-950/80 backdrop-blur-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
        >
          {/* Image Half with Direct On-Photo Prev/Next Buttons */}
          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-[380px] bg-forest-950 overflow-hidden">
            <Image
              key={activeStage.step}
              src={activeStage.image}
              alt={activeStage.title}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center transition-opacity duration-300"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/15 to-transparent"
            />

            {/* On-Image Previous / Next Buttons (Easy Discovery on Mobile & Desktop) */}
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous stage: ${prevStage.title}`}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-forest-950/80 hover:bg-lime-400 text-white hover:text-forest-950 border border-white/25 backdrop-blur-md flex items-center justify-center shadow-lg transition-all active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next stage: ${nextStage.title}`}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-forest-950/80 hover:bg-lime-400 text-white hover:text-forest-950 border border-white/25 backdrop-blur-md flex items-center justify-center shadow-lg transition-all active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            >
              <ChevronRight size={20} />
            </button>

            <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-2">
              <span className="rounded-full bg-forest-950/90 border border-lime-400/45 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-lime-300 backdrop-blur-md">
                Stage {activeStage.step} of 0{BREEDING_STAGES.length}
              </span>
              <span className="sm:hidden rounded-full bg-forest-950/80 border border-white/15 px-3 py-1 text-[10px] text-cream-200/80">
                Swipe photo
              </span>
            </div>
          </div>

          {/* Stage Details & Clear Prev / Next Navigation Bar */}
          <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-lime-400">
                <span>Step {activeStage.step}</span>
                <span className="h-1 w-1 rounded-full bg-lime-400/60" />
                <span>Midhula Farm Hut Workflow</span>
              </div>
              <h3 className="mt-2.5 font-serif text-3xl sm:text-4xl font-semibold text-white">
                {activeStage.title}
              </h3>
              <p className="mt-4 text-base sm:text-lg text-cream-100/90 leading-relaxed">
                {activeStage.summary}
              </p>
              <p className="mt-3 text-sm text-cream-200/75 leading-relaxed">
                {activeStage.detail}
              </p>
            </div>

            {/* Bottom Controls: Clear Named Prev/Next Buttons + Progress Dots */}
            <div className="mt-8 pt-6 border-t border-white/12 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 hover:border-white/40 text-white text-xs sm:text-sm font-medium px-4 sm:px-5 py-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                >
                  <ArrowLeft size={15} />
                  <span>{prevStage.title}</span>
                </button>

                <div className="hidden sm:flex items-center gap-2" aria-label="Stage indicator dots">
                  {BREEDING_STAGES.map((st, idx) => (
                    <button
                      key={st.step}
                      type="button"
                      aria-label={`Jump to stage ${st.step}: ${st.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        'h-2 rounded-full transition-all duration-300',
                        idx === activeIndex
                          ? 'w-8 bg-gradient-to-r from-lime-400 to-emerald-300'
                          : 'w-2.5 bg-white/25 hover:bg-white/55'
                      )}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-2 rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 text-xs sm:text-sm font-bold px-5 sm:px-6 py-2.5 shadow-[0_8px_24px_rgba(164,232,78,0.28)] transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Next: {nextStage.title}</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
