'use client'

import SmartImage from '@/components/ui/SmartImage'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import { AQUATIC_PILLARS } from '@/data/farm'
import { ensureGsapRegistered, setupEditorialReveal } from '@/lib/animations'
import { cn } from '@/lib/utils'

export default function AquaticWorld() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [activeId, setActiveId] = useState<string>(AQUATIC_PILLARS[0].index)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const { gsap } = ensureGsapRegistered()
    let stopReveal: (() => void) | undefined
    const ctx = gsap.context(() => {
      stopReveal = setupEditorialReveal(el, { y: 24, stagger: 0.08 })
    }, el)
    return () => {
      stopReveal?.()
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="explore"
      ref={sectionRef}
      className="relative bg-aquatic-900 text-white py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="animate-caustic caustic-overlay pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14"
        >
          <SectionHeading
            theme="dark"
            eyebrow="Explore Midhula Farm Hut"
            title="Stock, Fry &amp; Practical Breeding"
            subtitle="Explore the fish varieties we raise, see how early-stage fry are fed in dedicated tanks, and follow our four-step breeding routine."
          />

          <p className="text-xs font-medium uppercase tracking-[0.2em] text-lime-300/80 shrink-0">
            Select a card to preview
          </p>
        </div>

        <div data-reveal className="flex flex-col lg:flex-row gap-4 lg:gap-5">
          {AQUATIC_PILLARS.map((pillar) => {
            const isActive = activeId === pillar.index
            return (
              <div
                key={pillar.index}
                onMouseEnter={() => setActiveId(pillar.index)}
                onFocus={() => setActiveId(pillar.index)}
                onClick={() => setActiveId(pillar.index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveId(pillar.index)
                  }
                }}
                aria-expanded={isActive}
                className={cn(
                  'group relative h-[390px] sm:h-[440px] lg:h-[500px] rounded-3xl overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400',
                  isActive
                    ? 'lg:flex-[1.65] border-lime-400/50 shadow-[0_28px_60px_rgba(4,24,18,0.55)]'
                    : 'lg:flex-1 border-white/12 opacity-90 hover:opacity-100'
                )}
              >
                <SmartImage
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className={cn(
                    'object-cover transition-all duration-700',
                    isActive ? 'scale-105' : 'scale-100 group-hover:scale-105'
                  )}
                />

                <div
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-0 transition-opacity duration-500',
                    isActive
                      ? 'bg-gradient-to-t from-forest-950/95 via-forest-950/45 to-forest-950/15'
                      : 'bg-gradient-to-t from-forest-950/90 via-forest-950/60 to-forest-950/35'
                  )}
                />

                {/* Top Index & Subtle Tag */}
                <div className="absolute top-6 inset-x-6 flex items-center justify-between">
                  <span className="font-serif text-3xl font-semibold text-lime-300/90 leading-none">
                    {pillar.index}
                  </span>
                  <span
                    className={cn(
                      'rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] border backdrop-blur-md transition-colors',
                      isActive
                        ? 'bg-lime-400 text-forest-950 border-lime-300'
                        : 'bg-forest-950/65 text-cream-100/80 border-white/15'
                    )}
                  >
                    {pillar.subtitle}
                  </span>
                </div>

                {/* Bottom Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                    {pillar.title}
                  </h3>

                  <p
                    className={cn(
                      'mt-2.5 text-sm text-cream-100/85 leading-relaxed transition-all duration-300',
                      isActive
                        ? 'max-h-32 opacity-100'
                        : 'lg:max-h-0 lg:opacity-0 lg:overflow-hidden max-h-28 opacity-90'
                    )}
                  >
                    {pillar.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between">
                    <a
                      href={pillar.href}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-lime-300 hover:text-white transition-colors"
                    >
                      <span>{pillar.cta}</span>
                      <ArrowUpRight size={15} />
                    </a>
                    <span className="text-[11px] text-white/50 hidden sm:inline">
                      Midhula Farm Hut
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
