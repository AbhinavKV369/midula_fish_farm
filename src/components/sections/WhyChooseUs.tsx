'use client'

import SmartImage from '@/components/ui/SmartImage'
import { useEffect, useRef, useState } from 'react'
import {
  Award,
  Clock,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react'
import { FARM_INFO, SHIPPING_INFO, TESTIMONIALS } from '@/data/farm'
import {
  ensureGsapRegistered,
  setupCurtainReveal,
  setupEditorialReveal,
} from '@/lib/animations'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

const TRUST_ROWS = [
  {
    index: '01',
    title: 'Farm-Direct Pricing & Care',
    body: 'Ornamental and edible fish, freshwater shrimp, and crayfish raised directly at our Chembuchira, Thrissur farm.',
  },
  {
    index: '02',
    title: 'Retail & Wholesale Supply',
    body: 'Serving individual aquarium hobbyists as well as wholesale buyers at fair, transparent rates.',
  },
  {
    index: '03',
    title: 'Pan-India Live Courier',
    body: SHIPPING_INFO.coverage,
  },
  {
    index: '04',
    title: 'Clear DOA Terms & Tracking',
    body: SHIPPING_INFO.doaPolicy,
  },
]

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [reviewIdx, setReviewIdx] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const { gsap } = ensureGsapRegistered()
    let stopReveal: (() => void) | undefined
    let stopCurtain: (() => void) | undefined
    const ctx = gsap.context(() => {
      stopReveal = setupEditorialReveal(el, { y: 22, stagger: 0.06 })
      stopCurtain = setupCurtainReveal(el)
    }, el)
    return () => {
      stopReveal?.()
      stopCurtain?.()
      ctx.revert()
    }
  }, [])

  const activeReview = TESTIMONIALS[reviewIdx]

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative bg-aquatic-950 text-white py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="animate-caustic caustic-overlay pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Trust + Shipping + Reviews Column */}
          <div className="lg:col-span-6 space-y-8">
            <div data-reveal>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-8 bg-lime-400" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-lime-300">
                  Reviews, Shipping &amp; Terms
                </span>
              </div>

              <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-semibold leading-[1.06] text-white">
                Why Keepers &amp; Buyers Choose{' '}
                <span className="italic font-normal text-lime-400">
                  Midhula Farm Hut
                </span>
              </h2>
            </div>

            {/* Clean Architectural Hairline Index Rows */}
            <div data-reveal className="divide-y divide-white/12 border-y border-white/12">
              {TRUST_ROWS.map((row) => (
                <div
                  key={row.index}
                  className="py-5 grid grid-cols-12 gap-4 items-start group"
                >
                  <span className="col-span-2 sm:col-span-1 font-serif text-xl font-semibold text-lime-300/90 group-hover:text-lime-300 transition-colors">
                    {row.index}
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      {row.title}
                    </h3>
                    <p className="mt-1 text-sm text-cream-200/75 leading-relaxed">
                      {row.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Verified Customer Rating Switcher (TESTIMONIALS) */}
            <div
              data-reveal
              className="rounded-3xl border border-white/15 bg-forest-900/70 backdrop-blur-md p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-lime-300">
                  <Award size={15} />
                  <span>Verified Reputation</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setReviewIdx(idx)}
                      className={cn(
                        'rounded-full px-3 py-1 text-[11px] font-semibold transition-colors',
                        idx === reviewIdx
                          ? 'bg-lime-400 text-forest-950'
                          : 'bg-white/10 text-cream-100/80 hover:bg-white/20'
                      )}
                    >
                      {t.platform}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-lime-400/15 border border-lime-400/35 px-3 py-1 text-xs font-semibold text-lime-300">
                    <Star size={12} className="fill-lime-300 text-lime-300" />
                    {activeReview.platform === 'Facebook'
                      ? `${activeReview.rating}% Recommended`
                      : `${activeReview.rating.toFixed(1)} / 5.0`}
                  </span>
                  <span className="text-xs text-cream-200/75">
                    {activeReview.totalReviews}+ Verified Reviews · {activeReview.highlight}
                  </span>
                </div>
                <blockquote className="mt-3 font-serif text-xl sm:text-2xl text-white leading-snug">
                  &ldquo;{activeReview.quote}&rdquo;
                </blockquote>
              </div>
            </div>

            {/* Primary WhatsApp & Visit Info */}
            <div data-reveal className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={buildWhatsAppUrl(
                  'Hi Midhun, let’s talk fish! Please share today’s stock list and Pan-India shipping slots.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 font-semibold text-sm px-7 py-3.5 transition-all hover:-translate-y-0.5 shadow-[0_14px_34px_rgba(164,232,78,0.28)]"
              >
                <MessageCircle size={17} />
                <span>Let&apos;s Talk Fish on WhatsApp</span>
              </a>

              <div className="text-xs text-cream-200/75 space-y-1">
                <p className="inline-flex items-center gap-1.5">
                  <Clock size={13} className="text-lime-400" />
                  {FARM_INFO.operatingHours}
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-lime-400" />
                  {FARM_INFO.shortLocation}
                </p>
              </div>
            </div>
          </div>

          {/* Right Discus Visual + Dispatch Protocol Card */}
          <div className="lg:col-span-6 space-y-6">
            <div
              data-curtain
              className="relative aspect-[4/4.2] w-full rounded-3xl overflow-hidden border border-white/15 shadow-[0_32px_70px_rgba(4,24,18,0.65)]"
            >
              <SmartImage
                src="/images/real-farm/mfh-red-jewel-pair.jpg"
                alt="Vibrant Red Jewel Cichlid pair raised at Midhula Farm Hut, Thrissur"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/15 to-transparent"
              />

              {/* Verified Breeder Emblem Stamp */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2.5 rounded-full bg-forest-950/85 backdrop-blur-md border border-white/20 pl-1.5 pr-3.5 py-1 shadow-lg">
                <div className="relative w-6 h-6 rounded-full overflow-hidden border border-white/20 ring-1 ring-lime-400/50 shrink-0">
                  <SmartImage
                    src="/images/logo/midhula-farm-hut-logo.jpg"
                    alt="Midhula Farm Hut Seal"
                    fill
                    sizes="24px"
                    className="object-cover scale-[1.08]"
                  />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-lime-300">
                  Authentic Breeder
                </span>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-lime-300">
                    Oxygen &amp; Temperature Control
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white mt-1">
                    Packed Carefully for Live Transit
                  </h3>
                </div>
                <span className="rounded-full bg-forest-950/80 backdrop-blur-md border border-lime-400/35 px-3.5 py-1.5 text-xs font-semibold text-lime-300">
                  {SHIPPING_INFO.availability}
                </span>
              </div>
            </div>

            {/* Pan-India Courier Specs Grid */}
            <div
              data-reveal
              className="rounded-3xl border border-white/12 bg-forest-900/60 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="flex items-start gap-3">
                <PackageCheck size={18} className="text-lime-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-lime-300">
                    Packaging Standard
                  </p>
                  <p className="mt-1 text-xs text-cream-100/80 leading-relaxed">
                    {SHIPPING_INFO.packaging}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck size={18} className="text-lime-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-lime-300">
                    Tracking &amp; Express
                  </p>
                  <p className="mt-1 text-xs text-cream-100/80 leading-relaxed">
                    {SHIPPING_INFO.tracking}. {SHIPPING_INFO.transitNote}
                  </p>
                </div>
              </div>
              <div className="sm:col-span-2 pt-3 border-t border-white/10 flex items-center gap-2.5 text-xs text-cream-200/80">
                <ShieldCheck size={16} className="text-lime-400 shrink-0" />
                <span>{SHIPPING_INFO.doaPolicy}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
