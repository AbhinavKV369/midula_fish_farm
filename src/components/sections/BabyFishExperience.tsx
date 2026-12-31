'use client'

import SmartImage from '@/components/ui/SmartImage'
import { useEffect, useRef } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import {
  ensureGsapRegistered,
  setupCurtainReveal,
  setupDepthParallax,
  setupEditorialReveal,
} from '@/lib/animations'

const NURSERY_STANDARDS = [
  {
    title: 'Dedicated Nursery Water',
    detail: 'Calm fry tanks kept clean with gentle water changes and minimal disturbance.',
  },
  {
    title: 'Live Artemia Nutrition',
    detail: 'Newly hatched baby fish are fed live artemia to build steady early appetite and strength.',
  },
  {
    title: 'Balanced Stocking Space',
    detail: 'Appropriate tank volume per batch helps fry swim freely and develop evenly.',
  },
  {
    title: 'Careful Batch Observation',
    detail: 'Every young shoal is checked closely before moving to juvenile availability.',
  },
]

export default function BabyFishExperience() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const { gsap } = ensureGsapRegistered()
    let stopReveal: (() => void) | undefined
    let stopCurtain: (() => void) | undefined
    const ctx = gsap.context(() => {
      stopReveal = setupEditorialReveal(el)
      stopCurtain = setupCurtainReveal(el)
      setupDepthParallax(el)
    }, el)
    return () => {
      stopReveal?.()
      stopCurtain?.()
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="baby-fish"
      ref={sectionRef}
      className="relative bg-ivory-50 text-ink-900 py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Layered Panorama Showcase */}
          <div className="lg:col-span-7 relative">
            <div
              data-curtain
              className="relative aspect-[16/10] w-full overflow-hidden organic-panorama-frame shadow-[0_32px_70px_rgba(7,38,28,0.16)] border border-forest-900/10"
            >
              <SmartImage
                src="/images/real-farm/mfh-fry-school-cichlid.jpg"
                alt="Golden parent cichlid guarding an active school of baby fry in a planted tank"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-950/45 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-white">
                <span className="rounded-full bg-forest-950/80 backdrop-blur-md border border-white/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-lime-300">
                  Nursery Tank Shoal
                </span>
                <span className="hidden sm:inline text-xs text-cream-100/90">
                  Nooluvally, Thrissur
                </span>
              </div>
            </div>

            {/* Overlapping Secondary Close-up with Opposite Parallax Speed */}
            <div
              data-parallax="-28"
              className="hidden sm:block absolute -bottom-8 -right-4 lg:-right-6 w-48 lg:w-56 aspect-[4/3] rounded-2xl overflow-hidden border-4 border-ivory-50 shadow-[0_22px_50px_rgba(7,38,28,0.22)]"
            >
              <SmartImage
                src="/images/real-farm/mfh-platinum-guppy.jpg"
                alt="Close-up of a Platinum Dumbo Guppy bred at Midhula Farm Hut"
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Nursery Editorial Copy */}
          <div className="lg:col-span-5 space-y-6">
            <div data-reveal className="inline-flex items-center gap-2.5">
              <span className="h-px w-8 bg-forest-700" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-forest-700">
                Fry &amp; Early Growth
              </span>
            </div>

            <h2
              data-reveal
              className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-ink-900"
            >
              Healthy Juveniles Begin in Patient Nursery Tanks
            </h2>

            <p data-reveal className="text-base text-ink-700 leading-relaxed">
              Every active fish offered at our farm starts in calm nursery tanks raised with
              live artemia feeds and regular observation — giving retail keepers and wholesale
              partners hardy, well-adjusted stock.
            </p>

            <div data-reveal className="space-y-3 pt-1">
              {NURSERY_STANDARDS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-ink-900/10 bg-white/80 px-4 py-3 transition-colors hover:border-lime-600/40"
                >
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-lime-400/25 text-forest-800 flex items-center justify-center shrink-0">
                    <Check size={14} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{item.title}</p>
                    <p className="text-xs text-ink-700 mt-0.5 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div data-reveal className="pt-2">
              <a
                href="#breeding"
                className="group inline-flex items-center gap-2 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-sm font-semibold px-6 py-3 transition-all"
              >
                <span>See Our 4-Stage Breeding Cycle</span>
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
