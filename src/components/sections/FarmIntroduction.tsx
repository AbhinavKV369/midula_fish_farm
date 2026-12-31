'use client'

import SmartImage from '@/components/ui/SmartImage'
import { useEffect, useRef } from 'react'
import { ArrowUpRight, CheckCircle2, MapPin, ShieldCheck, Truck } from 'lucide-react'
import { FARM_INFO, SOCIAL_METRICS } from '@/data/farm'
import {
  ensureGsapRegistered,
  setupCurtainReveal,
  setupDepthParallax,
  setupEditorialReveal,
  setupStatCounters,
} from '@/lib/animations'

export default function FarmIntroduction() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const { gsap } = ensureGsapRegistered()
    let stopReveal: (() => void) | undefined
    let stopCurtain: (() => void) | undefined
    let stopCount: (() => void) | undefined
    const ctx = gsap.context(() => {
      stopReveal = setupEditorialReveal(el)
      stopCurtain = setupCurtainReveal(el)
      setupDepthParallax(el)
      stopCount = setupStatCounters(el)
    }, el)
    return () => {
      stopReveal?.()
      stopCurtain?.()
      stopCount?.()
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-cream-50 text-ink-900 py-12 sm:py-16 lg:py-20 overflow-hidden"
    >
      {/* Delicate ambient leaf glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-12 w-[460px] h-[460px] rounded-full bg-lime-400/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Copy & Metrics Column */}
          <div className="lg:col-span-6 space-y-6">
            <div data-reveal className="inline-flex items-center gap-2.5">
              <span className="h-px w-8 bg-forest-700" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-forest-700">
                Founded by {FARM_INFO.founder} · Thrissur, Kerala
              </span>
            </div>

            <h2
              data-reveal
              className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.06] tracking-tight text-ink-900 text-balance"
            >
              Grown in Thrissur. Shipped Across India.
            </h2>

            <p data-reveal className="text-base sm:text-lg text-ink-700 leading-relaxed">
              Based in {FARM_INFO.shortLocation},{' '}
              <strong className="font-semibold text-ink-900">{FARM_INFO.name}</strong> raises
              ornamental and edible fishes, dwarf shrimp, and crayfish for both retail hobbyists
              and wholesale buyers — supported by {SOCIAL_METRICS.youtube.videos} Malayalam
              breeding guides on YouTube and tracked Pan-India delivery.
            </p>

            {/* Key Value Bullet Pills */}
            <div data-reveal className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-start gap-3 rounded-2xl border border-ink-900/10 bg-white/70 px-4 py-3.5">
                <CheckCircle2 size={18} className="text-lime-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-ink-900">Retail &amp; Wholesale</p>
                  <p className="text-xs text-ink-700 mt-0.5">
                    Single-tank hobbyists and shop buyers at affordable farm pricing
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-ink-900/10 bg-white/70 px-4 py-3.5">
                <Truck size={18} className="text-lime-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-ink-900">Pan-India Courier</p>
                  <p className="text-xs text-ink-700 mt-0.5">
                    Oxygen-sealed live dispatch with temperature control and tracking
                  </p>
                </div>
              </div>
            </div>

            {/* Animated Verified Metric Strip */}
            <div
              data-reveal
              className="grid grid-cols-3 gap-4 pt-6 border-t border-ink-900/12"
            >
              <div>
                <p
                  data-count="91.2"
                  data-decimals="1"
                  data-suffix="K+"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-forest-800 leading-none"
                >
                  {SOCIAL_METRICS.youtube.subscribers}
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-ink-700">
                  YouTube Subscribers
                </p>
              </div>
              <div>
                <p
                  data-count="28.7"
                  data-decimals="1"
                  data-suffix="K+"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-forest-800 leading-none"
                >
                  {SOCIAL_METRICS.instagram.followers}
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-ink-700">
                  Instagram Followers
                </p>
              </div>
              <div>
                <p
                  data-count="4.7"
                  data-decimals="1"
                  data-suffix="★"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-forest-800 leading-none"
                >
                  {FARM_INFO.googleMapsRating}★
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-ink-700">
                  Google Maps ({FARM_INFO.googleMapsReviews}+)
                </p>
              </div>
            </div>

            <div data-reveal className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#explore"
                className="inline-flex items-center gap-2 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-sm font-semibold px-6 py-3 transition-all hover:-translate-y-0.5"
              >
                <span>See Our Breeding Flow</span>
                <ArrowUpRight size={16} />
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-700">
                <MapPin size={14} className="text-lime-700" />
                {FARM_INFO.operatingHours}
              </span>
            </div>
          </div>

          {/* Organic Image Composition with GSAP Curtain + Depth Parallax */}
          <div className="lg:col-span-6 relative">
            <div data-parallax="26" className="relative">
              <div
                data-curtain
                className="relative aspect-[4/4.3] w-full max-w-lg mx-auto overflow-hidden organic-farm-frame shadow-[0_32px_70px_rgba(7,38,28,0.16)] border border-forest-900/10"
              >
                <SmartImage
                  src="/images/real-farm/mfh-outdoor-tanks.jpg"
                  alt="Authentic outdoor greenhouse breeding tanks and tubs at Midhula Farm Hut, Thrissur"
                  fill
                  sizes="(max-width: 1024px) 92vw, 520px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent"
                />
              </div>

              {/* Official Farm Emblem Stamp */}
              <div
                data-reveal
                className="absolute -top-4 -right-2 sm:-right-4 rounded-2xl bg-forest-950/95 backdrop-blur-md p-3 text-white border border-white/15 shadow-2xl flex items-center gap-3 z-10"
              >
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/20 ring-2 ring-lime-400/60 shrink-0">
                  <SmartImage
                    src="/images/logo/midhula-farm-hut-logo.jpg"
                    alt="Midhula Farm Hut Seal"
                    fill
                    sizes="48px"
                    className="object-cover scale-[1.08]"
                  />
                </div>
                <div className="pr-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-lime-300">
                    Official Farm Seal
                  </p>
                  <p className="text-xs font-serif font-bold text-white">
                    Midhula Farm Hut
                  </p>
                  <p className="text-[10px] text-cream-200/70">
                    Chembuchira, Thrissur
                  </p>
                </div>
              </div>

              {/* Floating Editorial Proof Badge */}
              <div
                data-reveal
                className="hidden sm:flex items-center gap-3.5 absolute -bottom-4 left-2 lg:-left-6 rounded-2xl bg-forest-900 text-white px-5 py-4 shadow-2xl border border-white/15 max-w-[280px]"
              >
                <div className="w-10 h-10 rounded-full bg-lime-400/20 border border-lime-400/40 flex items-center justify-center text-lime-300 shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-lime-300 uppercase">
                    On-Farm Guides
                  </p>
                  <p className="text-xs text-cream-100/85 mt-0.5 leading-snug">
                    {SOCIAL_METRICS.youtube.videos} Malayalam videos shared on {FARM_INFO.youtubeHandle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
