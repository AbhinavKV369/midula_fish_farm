'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const RING_RADIUS = 56
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

export default function SiteLoader() {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      setDone(true)
      return
    }

    const start = performance.now()
    const minDuration = 1050 // snappy, high-end pacing
    let rafId = 0
    let pageLoaded = document.readyState === 'complete'

    const onLoad = () => {
      pageLoaded = true
    }
    window.addEventListener('load', onLoad, { once: true })

    const tick = (now: number) => {
      const elapsed = now - start
      const timeRatio = Math.min(1, elapsed / minDuration)
      // Ease-out cubic for silky counter feel
      const eased = 1 - Math.pow(1 - timeRatio, 3)
      const cap = pageLoaded ? 100 : 92
      const next = Math.min(cap, Math.round(eased * 100))

      setProgress(next)

      if (timeRatio >= 1 && pageLoaded) {
        setProgress(100)
        setExiting(true)
        window.setTimeout(() => setDone(true), 680)
        return
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    // Hard safety cap so loader never lingers on slow mobile connections
    const safetyTimer = window.setTimeout(() => {
      pageLoaded = true
      setProgress(100)
      setExiting(true)
      window.setTimeout(() => setDone(true), 680)
    }, 2600)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(safetyTimer)
      window.removeEventListener('load', onLoad)
    }
  }, [])

  useEffect(() => {
    if (done || exiting) return
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
    }
  }, [done, exiting])

  if (done) return null

  const dashOffset = RING_CIRCUMFERENCE * (1 - progress / 100)

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Midhula Farm Hut"
      className={cn(
        'fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#041812] text-white transition-all duration-700 ease-[cubic-bezier(0.77,0,0.175,1)]',
        exiting
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      )}
    >
      {/* Subtle underwater radial depth glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_45%_at_50%_48%,rgba(164,232,78,0.14)_0%,rgba(19,74,56,0.22)_42%,transparent_75%)]"
      />

      {/* Center Emblem + Precision SVG Progress Ring */}
      <div className="relative flex flex-col items-center">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 128 128"
            className="absolute inset-0 w-full h-full -rotate-90"
          >
            <circle
              cx="64"
              cy="64"
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
            />
            <circle
              cx="64"
              cy="64"
              r={RING_RADIUS}
              fill="none"
              stroke="url(#mfhLoaderGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              className="transition-[stroke-dashoffset] duration-150 ease-out"
            />
            <defs>
              <linearGradient id="mfhLoaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1A6B58" />
                <stop offset="55%" stopColor="#83CC2A" />
                <stop offset="100%" stopColor="#BDF272" />
              </linearGradient>
            </defs>
          </svg>

          {/* Official Circular Farm Medallion */}
          <div className="relative w-20 h-20 rounded-full overflow-hidden ring-1 ring-lime-400/50 shadow-[0_0_32px_rgba(164,232,78,0.25)]">
            <Image
              src="/images/logo/midhula-farm-hut-logo.jpg"
              alt="Midhula Farm Hut"
              fill
              sizes="80px"
              className="object-cover scale-[1.08]"
              priority
            />
          </div>
        </div>

        {/* Brand Wordmark */}
        <p className="mt-7 font-serif text-2xl sm:text-3xl font-semibold tracking-[0.14em] text-white">
          MIDHULA
        </p>
        <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.34em] text-lime-300/90">
          Farm Hut · Thrissur
        </p>

        {/* Minimal Hairline Progress Track + Percentage */}
        <div className="mt-8 w-44 flex flex-col items-center gap-2.5">
          <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
            <div
              style={{ transform: `scaleX(${progress / 100})` }}
              className="h-full w-full origin-left bg-gradient-to-r from-aquatic-600 via-lime-400 to-lime-300 transition-transform duration-150 ease-out"
            />
          </div>
          <span className="font-mono text-[11px] tracking-[0.22em] text-cream-200/75 tabular-nums">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
      </div>

      {/* Quiet Bottom Slogan */}
      <p className="absolute bottom-8 text-[10px] font-medium uppercase tracking-[0.28em] text-cream-200/45">
        Find Your Need · Feel the Reality
      </p>
    </div>
  )
}
