'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, MapPin, MessageCircle, Pause, Play, Sparkles } from 'lucide-react'
import WaveDivider from '@/components/ui/WaveDivider'
import { FARM_INFO, SOCIAL_METRICS } from '@/data/farm'
import { ensureGsapRegistered, prefersReducedMotion } from '@/lib/animations'
import { buildWhatsAppUrl } from '@/lib/utils'

const TOTAL_FRAMES = 120
const NATIVE_WIDTH = 1280
const NATIVE_HEIGHT = 720

function frameUrl(index: number): string {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(3, '0')
  return `/videos/hero-frames/frame_${num}.webp`
}

export default function HeroExperience() {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const mobileVideoRef = useRef<HTMLVideoElement | null>(null)

  const framesRef = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  )

  const [scrubProgress, setScrubProgress] = useState(0)
  const [mobilePlaying, setMobilePlaying] = useState(true)

  // Full-Screen Cover Canvas Frame Renderer with High-DPI Clarity
  const drawFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const frames = framesRef.current
    const targetIdx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(frameIdx)))

    let img = frames[targetIdx]
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const up = targetIdx + offset
        const down = targetIdx - offset
        if (up < TOTAL_FRAMES && frames[up]?.complete && frames[up]!.naturalWidth > 0) {
          img = frames[up]
          break
        }
        if (down >= 0 && frames[down]?.complete && frames[down]!.naturalWidth > 0) {
          img = frames[down]
          break
        }
      }
    }
    if (!img) return

    const cW = canvas.width
    const cH = canvas.height
    if (cW === 0 || cH === 0) return

    // Scale to cover full screen
    const scale = Math.max(cW / NATIVE_WIDTH, cH / NATIVE_HEIGHT)
    const drawW = NATIVE_WIDTH * scale
    const drawH = NATIVE_HEIGHT * scale
    // Shift slightly right so the terra-cotta pipe opening remains in the right half
    const drawX = (cW - drawW) * 0.46
    const drawY = (cH - drawH) * 0.5

    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(img, drawX, drawY, drawW, drawH)
  }, [])

  // Auto-resize canvas with High-DPI sharpness across full screen
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      drawFrame(scrubProgress * (TOTAL_FRAMES - 1))
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    return () => window.removeEventListener('resize', resize)
  }, [drawFrame, scrubProgress])

  // Initial Staggered Entrance
  useEffect(() => {
    const contentEl = contentRef.current
    if (!contentEl || prefersReducedMotion()) return

    const { gsap } = ensureGsapRegistered()
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.05,
          clearProps: 'transform,opacity',
        }
      )
    }, contentEl)

    return () => ctx.revert()
  }, [])

  // Network-Aware Priority Preloader:
  // Never starves page images on slow networks (3G/2G/saveData).
  useEffect(() => {
    let cancelled = false
    let timerId: number | undefined

    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string }
      }
    ).connection
    const isSlowOrSaveData =
      Boolean(conn?.saveData) ||
      ['slow-2g', '2g', '3g'].includes(conn?.effectiveType ?? '')
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches

    // Always stop here on mobile (native video handles playback) or slow networks (poster stays crisp)
    if (!isDesktop || isSlowOrSaveData) {
      return
    }

    const order: number[] = []
    const added = new Set<number>()
    const add = (i: number) => {
      if (!added.has(i)) {
        added.add(i)
        order.push(i)
      }
    }

    add(0)
    for (let i = 0; i < TOTAL_FRAMES; i += 6) add(i)
    for (let i = 0; i < TOTAL_FRAMES; i += 2) add(i)
    for (let i = 0; i < TOTAL_FRAMES; i++) add(i)

    let cursor = 0
    const concurrency = 3

    const pump = () => {
      if (cancelled) return
      const end = Math.min(order.length, cursor + concurrency)
      while (cursor < end) {
        const idx = order[cursor++]
        const img = new window.Image()
        img.decoding = 'async'
        img.src = frameUrl(idx)
        img.onload = () => {
          if (cancelled) return
          framesRef.current[idx] = img
          if (idx === 0) drawFrame(0)
        }
      }
      if (cursor < order.length) {
        timerId = window.setTimeout(pump, 120)
      }
    }

    const startAfterLoad = () => {
      if (cancelled) return
      timerId = window.setTimeout(pump, 600)
    }

    if (document.readyState === 'complete') {
      startAfterLoad()
    } else {
      window.addEventListener('load', startAfterLoad, { once: true })
    }

    return () => {
      cancelled = true
      if (timerId) window.clearTimeout(timerId)
      window.removeEventListener('load', startAfterLoad)
    }
  }, [drawFrame])

  // Desktop Scroll-Scrubbing GSAP Pin Engine across full screen
  useEffect(() => {
    const stageEl = stageRef.current
    if (!stageEl || prefersReducedMotion()) return

    const { gsap, ScrollTrigger } = ensureGsapRegistered()
    let rafId = 0
    let targetProgress = 0
    let currentProgress = 0
    let desktopActive = false

    const renderTick = () => {
      if (!desktopActive) return
      currentProgress += (targetProgress - currentProgress) * 0.2
      setScrubProgress(currentProgress)
      drawFrame(currentProgress * (TOTAL_FRAMES - 1))
      rafId = window.requestAnimationFrame(renderTick)
    }

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      desktopActive = true
      rafId = window.requestAnimationFrame(renderTick)

      const st = ScrollTrigger.create({
        trigger: stageEl,
        start: 'top top',
        end: '+=140%',
        pin: true,
        scrub: 0.45,
        anticipatePin: 1,
        fastScrollEnd: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          targetProgress = self.progress
        },
      })

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: stageEl,
            start: 'top top',
            end: '+=130%',
            scrub: true,
          },
        })
      }

      requestAnimationFrame(() => ScrollTrigger.refresh())

      return () => {
        desktopActive = false
        window.cancelAnimationFrame(rafId)
        st.kill()
      }
    })

    mm.add('(max-width: 1023px)', () => {
      desktopActive = false
      window.cancelAnimationFrame(rafId)
      const vid = mobileVideoRef.current
      if (vid) {
        vid.play().then(() => setMobilePlaying(true)).catch(() => setMobilePlaying(false))
      }
      return () => vid?.pause()
    })

    return () => {
      desktopActive = false
      window.cancelAnimationFrame(rafId)
      mm.revert()
    }
  }, [drawFrame])

  const toggleMobilePlayback = () => {
    const vid = mobileVideoRef.current
    if (!vid) return
    if (vid.paused) {
      vid.play().then(() => setMobilePlaying(true)).catch(() => {})
    } else {
      vid.pause()
      setMobilePlaying(false)
    }
  }

  return (
    <section
      id="hero"
      className="relative bg-[#03140E] text-white min-h-[100svh] overflow-hidden"
    >
      <div
        ref={stageRef}
        className="relative min-h-[100svh] w-full flex items-center overflow-hidden"
      >
        {/* ============================================================== */}
        {/* TRUE FULL-SCREEN 20S UNDERWATER VIDEO / CANVAS BACKGROUND     */}
        {/* ============================================================== */}
        {/* Instant Hero Poster Backdrop (shows sharp frame immediately on slow networks) */}
        <Image
          src="/images/hero/hero-poster.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={80}
          aria-hidden="true"
          className="object-cover object-[48%_center] pointer-events-none contrast-[1.04] saturate-[1.08]"
        />

        {/* Desktop: 60fps Full-Screen Sharp Canvas Sequence */}
        <canvas
          ref={canvasRef}
          aria-label="20-second underwater tank emergence sequence from Midhula Farm Hut"
          className="hidden lg:block absolute inset-0 w-full h-full object-cover pointer-events-none contrast-[1.04] saturate-[1.08]"
        />

        {/* Mobile: Full-Screen Native Looping Video */}
        <video
          ref={mobileVideoRef}
          className="lg:hidden absolute inset-0 w-full h-full object-cover object-[48%_center] scale-[1.03] pointer-events-none contrast-[1.04] saturate-[1.08]"
          src="/videos/hero/hero-underwater.mp4"
          poster="/images/hero/hero-poster.jpg"
          muted
          loop
          autoPlay
          playsInline
          preload="metadata"
          aria-hidden="true"
        />

        {/* ============================================================== */}
        {/* HIGH-CONTRAST DIRECTIONAL GRADIENT: Solid Left, Open Right     */}
        {/* ============================================================== */}
        {/* Deep forest scrim across left 55% ensures text is 100% crisp without obscuring the right pipe */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020D08] from-35% via-[#020D08]/90 via-55% to-transparent"
        />
        {/* Subtle top & bottom edge shading */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07261C]/85 via-transparent to-[#020D08]/85"
        />
        {/* Ambient Underwater Caustic - masked to right side only so ripples never shimmer over text */}
        <div
          aria-hidden="true"
          className="animate-caustic caustic-overlay pointer-events-none absolute inset-0 opacity-25 [mask-image:linear-gradient(to_right,transparent_0%,transparent_45%,black_75%)]"
        />

        {/* ============================================================== */}
        {/* HERO CONTENT: Strictly Aligned Left Editorial Column           */}
        {/* ============================================================== */}
        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-10 pt-20 sm:pt-24 pb-10 sm:pb-12 min-h-[100svh] flex flex-col justify-center">
          <div ref={contentRef} className="max-w-2xl lg:max-w-3xl">
            {/* Official Brand & Location Pill */}
            <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full bg-[#07261C]/90 border border-lime-400/40 pl-1.5 pr-4 py-1 backdrop-blur-md shadow-lg mb-5">
              <div className="relative w-6 h-6 rounded-full overflow-hidden border border-white/20 ring-1 ring-lime-400/60 shrink-0">
                <Image
                  src="/images/logo/midhula-farm-hut-logo.jpg"
                  alt="Midhula Farm Hut"
                  fill
                  sizes="24px"
                  className="object-cover scale-[1.1]"
                  priority
                />
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
                Nooluvally · Thrissur · Kerala
              </span>
            </div>

            {/* Giant Editorial Display Headline (Playfair Display) */}
            <h1 className="hero-stagger font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold leading-[1.08] tracking-tight text-white drop-shadow-md">
              Find Your Need.
              <span className="block mt-2 font-normal italic text-transparent bg-clip-text bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-300">
                Feel the Reality.
              </span>
            </h1>

            {/* High-Readability Editorial Card Plate (Crystal-Clear Human Readability) */}
            <div className="hero-stagger mt-6 max-w-xl rounded-2xl bg-[#041812]/85 backdrop-blur-xl border border-white/20 p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <p className="text-base sm:text-[1.075rem] text-white font-medium leading-[1.75] drop-shadow-sm">
                Welcome to <strong className="text-lime-300 font-bold">{FARM_INFO.name}</strong>.
                Kerala&apos;s trusted retail and wholesale aquarium breeder in{' '}
                <span className="text-cream-100 font-semibold">{FARM_INFO.shortLocation}</span>.
                Outdoor tank breeding, 16+ thriving varieties, and oxygen-packed Pan-India delivery.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                href="#fish"
                className="group inline-flex items-center gap-2.5 rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 font-bold text-sm sm:text-base px-7 py-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_12px_32px_rgba(164,232,78,0.32)]"
              >
                <span>Explore 16 Varieties</span>
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#07261C]/80 hover:bg-white/15 backdrop-blur-md text-white font-medium text-sm sm:text-base px-6 py-3.5 transition-colors"
              >
                <Sparkles size={16} className="text-lime-300" />
                <span>Our Farm Story</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Hi Midhun, I want to enquire about live fish stock and Pan-India courier delivery from Midhula Farm Hut.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-950/70 hover:bg-emerald-900/90 backdrop-blur-md text-emerald-200 hover:text-white font-medium text-sm sm:text-base px-5 py-3.5 transition-colors"
              >
                <MessageCircle size={17} className="text-emerald-400" />
                <span>Quick WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={toggleMobilePlayback}
                aria-label={mobilePlaying ? 'Pause video' : 'Play video'}
                className="lg:hidden inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#07261C]/80 text-cream-100 text-xs font-medium px-4 py-3"
              >
                {mobilePlaying ? <Pause size={14} /> : <Play size={14} />}
                <span>{mobilePlaying ? 'Pause Video' : 'Play Video'}</span>
              </button>
            </div>

            {/* Verified Credentials 4-Metric Grid (Clean Architectural Glass Tiles) */}
            <div className="hero-stagger mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl">
              <div className="rounded-2xl bg-[#041812]/75 backdrop-blur-md border border-white/12 p-3.5 sm:p-4 transition-all duration-200 hover:border-lime-400/40 hover:bg-[#041812]/90">
                <div className="flex items-center justify-between">
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-lime-300 leading-none">
                    {SOCIAL_METRICS.youtube.subscribers}
                  </p>
                  <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-lime-400/20 text-lime-300">
                    YT
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-cream-200/85">
                  Subscribers
                </p>
                <p className="mt-0.5 text-[11px] text-cream-200/60 hidden sm:block">
                  {SOCIAL_METRICS.youtube.videos} Guides
                </p>
              </div>

              <div className="rounded-2xl bg-[#041812]/75 backdrop-blur-md border border-white/12 p-3.5 sm:p-4 transition-all duration-200 hover:border-lime-400/40 hover:bg-[#041812]/90">
                <div className="flex items-center justify-between">
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-white leading-none">
                    {SOCIAL_METRICS.instagram.followers}
                  </p>
                  <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-pink-400/20 text-pink-300">
                    IG
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-cream-200/85">
                  Followers
                </p>
                <p className="mt-0.5 text-[11px] text-cream-200/60 hidden sm:block truncate">
                  {SOCIAL_METRICS.instagram.posts} Posts
                </p>
              </div>

              <div className="rounded-2xl bg-[#041812]/75 backdrop-blur-md border border-white/12 p-3.5 sm:p-4 transition-all duration-200 hover:border-lime-400/40 hover:bg-[#041812]/90">
                <div className="flex items-center justify-between">
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-lime-300 leading-none">
                    {FARM_INFO.googleMapsRating}★
                  </p>
                  <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300">
                    MAPS
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-cream-200/85">
                  Google Maps
                </p>
                <p className="mt-0.5 text-[11px] text-cream-200/60 hidden sm:block">
                  {FARM_INFO.googleMapsReviews}+ Reviews
                </p>
              </div>

              <div className="rounded-2xl bg-[#041812]/75 backdrop-blur-md border border-white/12 p-3.5 sm:p-4 transition-all duration-200 hover:border-lime-400/40 hover:bg-[#041812]/90">
                <div className="flex items-center justify-between">
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-white leading-none">
                    Pan-India
                  </p>
                  <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-cyan-400/20 text-cyan-300">
                    LIVE
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-cream-200/85">
                  Courier
                </p>
                <p className="mt-0.5 text-[11px] text-cream-200/60 hidden sm:block">
                  Oxygen Packed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Organic Wave Transition into About section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
          <WaveDivider fill="#F7F3EA" variant="sweep-right" />
        </div>
      </div>
    </section>
  )
}
