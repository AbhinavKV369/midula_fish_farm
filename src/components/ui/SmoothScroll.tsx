'use client'

import { useEffect } from 'react'
import { ensureGsapRegistered, prefersReducedMotion } from '@/lib/animations'

const HEADER_OFFSET = 80

/**
 * Lightweight, zero-dependency smooth anchor scrolling + ScrollTrigger sync.
 * Uses native wheel/trackpad scrolling (zero lag, zero mobile hijacking) while
 * giving every #section link a silky cubic ease-out glide that clears the fixed header.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const { ScrollTrigger } = ensureGsapRegistered()
    let rafId = 0
    let cancelOnInput: (() => void) | null = null

    const animateScrollTo = (targetY: number) => {
      if (prefersReducedMotion()) {
        window.scrollTo(0, targetY)
        return
      }

      if (cancelOnInput) cancelOnInput()
      cancelAnimationFrame(rafId)

      const startY = window.scrollY
      const distance = targetY - startY
      if (Math.abs(distance) < 4) return

      const duration = Math.min(820, Math.max(360, Math.abs(distance) * 0.42))
      const startTime = performance.now()
      let stopped = false

      const stop = () => {
        stopped = true
        cancelAnimationFrame(rafId)
        window.removeEventListener('wheel', stop)
        window.removeEventListener('touchstart', stop)
        window.removeEventListener('keydown', stop)
        cancelOnInput = null
      }

      cancelOnInput = stop
      window.addEventListener('wheel', stop, { passive: true, once: true })
      window.addEventListener('touchstart', stop, { passive: true, once: true })
      window.addEventListener('keydown', stop, { passive: true, once: true })

      const step = (now: number) => {
        if (stopped) return
        const t = Math.min(1, (now - startTime) / duration)
        // Ease-out quart for crisp, weighted deceleration
        const eased = 1 - Math.pow(1 - t, 4)
        window.scrollTo(0, startY + distance * eased)
        if (t < 1) {
          rafId = requestAnimationFrame(step)
        } else {
          stop()
        }
      }

      rafId = requestAnimationFrame(step)
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return
      }
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      const el = document.querySelector<HTMLElement>(hash)
      if (!el) return

      e.preventDefault()
      const targetY =
        hash === '#hero'
          ? 0
          : Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET)

      animateScrollTo(targetY)
      window.history.replaceState(null, '', hash)
    }

    const onLoad = () => {
      ScrollTrigger.refresh()
    }

    document.addEventListener('click', onClick)
    window.addEventListener('load', onLoad, { once: true })

    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('load', onLoad)
      if (cancelOnInput) cancelOnInput()
      cancelAnimationFrame(rafId)
    }
  }, [])

  return null
}
