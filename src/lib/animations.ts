'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let registered = false

export function ensureGsapRegistered() {
  if (typeof window !== 'undefined' && !registered) {
    gsap.registerPlugin(ScrollTrigger)
    ScrollTrigger.config({ ignoreMobileResize: true })
    registered = true
  }
  return { gsap, ScrollTrigger }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

interface RevealOptions {
  selector?: string
  y?: number
  duration?: number
  stagger?: number
}

/**
 * Bulletproof element-level reveal driven by IntersectionObserver + GSAP motion.
 * Never traps elements at opacity 0 when Hero pins or sections resize dynamically.
 */
export function setupEditorialReveal(
  scopeEl: HTMLElement | null,
  options: RevealOptions = {}
) {
  if (!scopeEl || typeof window === 'undefined') return

  const {
    selector = '[data-reveal]',
    y = 22,
    duration = 0.72,
    stagger = 0.05,
  } = options

  const targets = Array.from(scopeEl.querySelectorAll<HTMLElement>(selector))
  if (!targets.length) return

  if (prefersReducedMotion()) {
    targets.forEach((el) => {
      el.style.opacity = '1'
      el.style.transform = 'none'
    })
    return
  }

  const { gsap } = ensureGsapRegistered()
  const revealed = new WeakSet<HTMLElement>()

  const revealEl = (el: HTMLElement, idx = 0) => {
    if (revealed.has(el)) return
    revealed.add(el)
    gsap.to(el, {
      y: 0,
      opacity: 1,
      duration,
      delay: Math.min(idx, 4) * stagger,
      ease: 'power3.out',
      overwrite: 'auto',
      clearProps: 'transform,opacity',
    })
  }

  // Only stage below-the-fold items slightly offset; keep anything already in/above view visible.
  const vh = window.innerHeight || 900
  targets.forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top <= vh * 0.96) {
      revealed.add(el)
      el.style.opacity = '1'
      el.style.transform = 'none'
    } else {
      gsap.set(el, { y, opacity: 0.01 })
    }
  })

  const observer = new IntersectionObserver(
    (entries) => {
      let enterCount = 0
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.98) {
          revealEl(entry.target as HTMLElement, enterCount++)
          observer.unobserve(entry.target)
        }
      })
    },
    { rootMargin: '80px 0px 0px 0px', threshold: 0.01 }
  )

  targets.forEach((el) => {
    if (!revealed.has(el)) observer.observe(el)
  })

  // Scroll safety sweep so ultra-fast scroll or hash jump never leaves anything unrevealed
  const onScrollSafety = () => {
    const viewLimit = window.innerHeight * 1.02
    targets.forEach((el) => {
      if (!revealed.has(el) && el.getBoundingClientRect().top <= viewLimit) {
        revealEl(el, 0)
        observer.unobserve(el)
      }
    })
  }
  window.addEventListener('scroll', onScrollSafety, { passive: true })

  return () => {
    observer.disconnect()
    window.removeEventListener('scroll', onScrollSafety)
  }
}

/**
 * Editorial image curtain reveal (`clip-path` wipe + subtle zoom settle).
 * Uses IntersectionObserver so pinned-spacer shifts never freeze frames closed.
 */
export function setupCurtainReveal(
  scopeEl: HTMLElement | null,
  selector = '[data-curtain]'
) {
  if (!scopeEl || typeof window === 'undefined' || prefersReducedMotion()) return
  const { gsap } = ensureGsapRegistered()

  const frames = Array.from(scopeEl.querySelectorAll<HTMLElement>(selector))
  if (!frames.length) return

  const revealed = new WeakSet<HTMLElement>()
  const vh = window.innerHeight || 900

  const openCurtain = (frame: HTMLElement) => {
    if (revealed.has(frame)) return
    revealed.add(frame)
    const img = frame.querySelector('img')
    gsap.to(frame, {
      clipPath: 'inset(0% 0% 0% 0% round 24px)',
      opacity: 1,
      duration: 0.95,
      ease: 'power3.out',
      overwrite: 'auto',
      clearProps: 'clipPath,opacity',
    })
    if (img) {
      gsap.to(img, {
        scale: 1,
        duration: 1.15,
        ease: 'power2.out',
        overwrite: 'auto',
        clearProps: 'transform',
      })
    }
  }

  frames.forEach((frame) => {
    if (frame.getBoundingClientRect().top <= vh * 0.95) {
      revealed.add(frame)
    } else {
      gsap.set(frame, { clipPath: 'inset(8% 0% 8% 0% round 24px)', opacity: 0.25 })
      const img = frame.querySelector('img')
      if (img) gsap.set(img, { scale: 1.08 })
    }
  })

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          openCurtain(entry.target as HTMLElement)
          observer.unobserve(entry.target)
        }
      })
    },
    { rootMargin: '100px 0px 0px 0px', threshold: 0.01 }
  )

  frames.forEach((f) => {
    if (!revealed.has(f)) observer.observe(f)
  })

  return () => observer.disconnect()
}

/**
 * Subtle desktop-only vertical scroll parallax for layered composition.
 */
export function setupDepthParallax(
  scopeEl: HTMLElement | null,
  selector = '[data-parallax]'
) {
  if (!scopeEl || prefersReducedMotion()) return
  const { gsap } = ensureGsapRegistered()

  const mm = gsap.matchMedia()
  mm.add('(min-width: 768px)', () => {
    const els = scopeEl.querySelectorAll<HTMLElement>(selector)
    els.forEach((el) => {
      const speed = Number(el.dataset.parallax || '32')
      gsap.fromTo(
        el,
        { y: -speed * 0.4 },
        {
          y: speed * 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: scopeEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        }
      )
    })
  })
}

/**
 * Numeric metric count-up triggered reliably via IntersectionObserver.
 */
export function setupStatCounters(
  scopeEl: HTMLElement | null,
  selector = '[data-count]'
) {
  if (!scopeEl || typeof window === 'undefined' || prefersReducedMotion()) return
  const { gsap } = ensureGsapRegistered()

  const counters = Array.from(scopeEl.querySelectorAll<HTMLElement>(selector))
  if (!counters.length) return

  const done = new WeakSet<HTMLElement>()

  const runCounter = (el: HTMLElement) => {
    if (done.has(el)) return
    done.add(el)
    const target = Number(el.dataset.count || '0')
    const decimals = Number(el.dataset.decimals || '0')
    const prefix = el.dataset.prefix || ''
    const suffix = el.dataset.suffix || ''
    const state = { value: 0 }

    gsap.to(state, {
      value: target,
      duration: 1.35,
      ease: 'power2.out',
      onUpdate: () => {
        const formatted =
          decimals > 0
            ? state.value.toFixed(decimals)
            : Math.round(state.value).toLocaleString('en-US')
        el.textContent = `${prefix}${formatted}${suffix}`
      },
    })
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          runCounter(entry.target as HTMLElement)
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 }
  )

  counters.forEach((c) => observer.observe(c))
  return () => observer.disconnect()
}
