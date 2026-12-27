'use client'

import { useEffect, useState } from 'react'
import { ArrowUp, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

const RING_RADIUS = 19
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

export default function ScrollDepthRail() {
  const [showFloating, setShowFloating] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let rafId = 0
    const updateScroll = () => {
      const y = window.scrollY
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0)
      setShowFloating(y > window.innerHeight * 0.65)
    }

    const handleScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateScroll)
    }

    updateScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  useEffect(() => {
    const footerEl = document.querySelector('footer')
    if (!footerEl) return
    const footerObserver = new IntersectionObserver(
      (entries) => {
        setFooterVisible(entries.some((e) => e.isIntersecting))
      },
      { threshold: 0.08 }
    )
    footerObserver.observe(footerEl)
    return () => footerObserver.disconnect()
  }, [])

  const scrollToTop = () => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  const dashOffset = RING_CIRCUMFERENCE * (1 - progress)

  return (
    <div
      className={cn(
        'fixed bottom-5 right-5 z-40 flex items-center gap-2.5 transition-all duration-300',
        showFloating
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      )}
    >
      {/* Floating WhatsApp CTA (hides gracefully over footer to avoid overlap) */}
      <a
        href={buildWhatsAppUrl(
          'Hi Midhun, I visited the Midhula Farm Hut website and would like current stock & Pan-India courier availability.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Inquire on WhatsApp"
        className={cn(
          'group relative inline-flex items-center gap-2.5 rounded-full bg-forest-900/95 backdrop-blur-md border border-lime-400/40 pl-3.5 pr-4 py-2.5 text-xs font-semibold text-white shadow-[0_14px_34px_rgba(4,24,18,0.38)] hover:bg-lime-400 hover:text-forest-950 transition-all duration-300',
          footerVisible
            ? 'opacity-0 scale-95 pointer-events-none w-0 overflow-hidden px-0 border-0'
            : 'opacity-100 scale-100'
        )}
      >
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-lime-400 group-hover:bg-forest-950" />
        </span>
        <MessageCircle size={15} className="shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">Live Stock &amp; Shipping</span>
        <span className="sm:hidden whitespace-nowrap">WhatsApp</span>
      </a>

      {/* High-Class Scroll-to-Top Button with Subtle Aquatic Progress Ring */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Back to top"
        className="group relative w-11 h-11 rounded-full bg-forest-900/95 backdrop-blur-md text-lime-300 hover:bg-lime-400 hover:text-forest-950 shadow-[0_12px_30px_rgba(4,24,18,0.45)] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 44 44"
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
        >
          <circle
            cx="22"
            cy="22"
            r={RING_RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.75"
          />
          <circle
            cx="22"
            cy="22"
            r={RING_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            className="text-lime-400 group-hover:text-forest-950 transition-[stroke-dashoffset] duration-150"
          />
        </svg>
        <ArrowUp
          size={16}
          className="relative z-10 transition-transform duration-200 group-hover:-translate-y-0.5"
        />
      </button>
    </div>
  )
}
