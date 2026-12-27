'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react'
import BrandMark from '@/components/ui/BrandMark'
import { FARM_INFO } from '@/data/farm'
import { FISH_CATEGORIES, FISH_SPECIES } from '@/data/fish'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

const NAV_LINKS = [
  { id: 'about', label: 'The Farm', href: '#about' },
  { id: 'explore', label: 'Ecosystem', href: '#explore' },
  { id: 'fish', label: 'Our Fish', href: '#fish', hasDropdown: true },
  { id: 'baby-fish', label: 'Fry Nursery', href: '#baby-fish' },
  { id: 'breeding', label: 'Breeding', href: '#breeding' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'why-us', label: 'Trust & Shipping', href: '#why-us' },
]

export default function Navbar() {
  const [scrollPct, setScrollPct] = useState(0)
  const [activeId, setActiveId] = useState('hero')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const sectionEls = [
      'hero',
      'about',
      'explore',
      'fish',
      'baby-fish',
      'breeding',
      'gallery',
      'why-us',
    ]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]

    const handleScroll = () => {
      const y = window.scrollY
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      setScrollPct(maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0)

      const probeY = 120
      let currentSection = 'hero'
      for (const el of sectionEls) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom > probeY) {
          currentSection = el.id
          break
        }
      }
      setActiveId(currentSection)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const categoryCounts = FISH_CATEGORIES.reduce<Record<string, number>>((acc, cat) => {
    acc[cat] =
      cat === 'All'
        ? FISH_SPECIES.length
        : FISH_SPECIES.filter((f) => f.category === cat).length
    return acc
  }, {})

  return (
    <>
      {/* Permanent Fixed Green Header across entire page scroll */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#07261C]/95 backdrop-blur-md border-b border-white/10 shadow-[0_4px_24px_rgba(4,24,18,0.45)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Brand Mark (Always dark-green theme with lime accent) */}
          <a
            href="#hero"
            aria-label="Midhula Farm Hut Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-full"
          >
            <BrandMark showSubtitle theme="dark" />
          </a>

          {/* Center Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-1.5"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={dropdownOpen}
                      onClick={() => {
                        document.getElementById('fish')?.scrollIntoView({ behavior: 'smooth' })
                        setDropdownOpen((prev) => !prev)
                      }}
                      className={cn(
                        'relative inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-colors',
                        isActive
                          ? 'bg-lime-400/20 text-lime-300 border border-lime-400/35'
                          : 'text-cream-100/85 hover:text-white hover:bg-white/10'
                      )}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        size={13}
                        className={cn(
                          'transition-transform duration-200',
                          dropdownOpen && 'rotate-180'
                        )}
                      />
                    </button>

                    {/* Category Popover */}
                    {dropdownOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[320px] z-50">
                        <div className="rounded-3xl bg-[#041812] backdrop-blur-xl border border-lime-400/25 p-3.5 shadow-[0_24px_60px_rgba(4,24,18,0.85)] text-white">
                          <div className="px-3 pt-1 pb-2 flex items-center justify-between border-b border-white/15">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-lime-300">
                              Filter Varieties
                            </span>
                            <span className="text-[10px] text-cream-200/80">
                              {FISH_SPECIES.length} Varieties
                            </span>
                          </div>
                          <div className="mt-2 grid grid-cols-2 gap-1.5">
                            {FISH_CATEGORIES.map((cat) => (
                              <a
                                key={cat}
                                href="#fish"
                                onClick={() => {
                                  setDropdownOpen(false)
                                  window.dispatchEvent(
                                    new CustomEvent('mfh:select-fish-category', {
                                      detail: cat,
                                    })
                                  )
                                }}
                                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium text-white bg-white/5 hover:bg-lime-400 hover:text-forest-950 transition-colors"
                              >
                                <span>{cat}</span>
                                <span className="text-[10px] opacity-80">
                                  {categoryCounts[cat]}
                                </span>
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={cn(
                    'relative inline-flex items-center px-3.5 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-colors',
                    isActive
                      ? 'bg-lime-400/20 text-lime-300 border border-lime-400/35'
                      : 'text-cream-100/85 hover:text-white hover:bg-white/10'
                  )}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-3">
            <a
              href={buildWhatsAppUrl(
                'Hi Midhun, I would like to inquire about wholesale/retail ornamental fish & Pan-India courier shipping.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 font-bold text-xs tracking-wide px-4 sm:px-5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(164,232,78,0.28)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forest-950 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-forest-950"></span>
              </span>
              <MessageCircle size={14} />
              <span>WhatsApp Stock</span>
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/15 transition-colors"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Hairline across the bottom of the navbar */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-white/5 overflow-hidden"
        >
          <div
            style={{ transform: `scaleX(${scrollPct / 100})` }}
            className="h-full w-full origin-left bg-gradient-to-r from-aquatic-600 via-lime-400 to-lime-300 transition-transform duration-75"
          />
        </div>
      </header>

      {/* Mobile Drawer (Clean Forest Green Overlay) */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="lg:hidden fixed inset-0 z-50 bg-[#041812] backdrop-blur-2xl text-white flex flex-col justify-between p-6 pt-24 overflow-y-auto"
        >
          <nav className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-4 flex items-center justify-between text-lg font-serif text-cream-100 hover:text-lime-300 transition-colors"
              >
                <span>{link.label}</span>
                <span className="text-xs text-lime-400 font-mono">→</span>
              </a>
            ))}
          </nav>

          <div className="space-y-4 pt-6">
            <p className="text-xs text-cream-200/75">
              {FARM_INFO.shortLocation} · {FARM_INFO.operatingHours}
            </p>
            <a
              href={buildWhatsAppUrl(
                'Hi Midhun, I would like to inquire about ornamental fish availability & Pan-India courier shipping.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-lime-400 text-forest-950 font-semibold text-sm px-6 py-3.5 shadow-lg"
            >
              <MessageCircle size={17} />
              <span>WhatsApp Midhun ({FARM_INFO.phoneDisplay})</span>
            </a>
          </div>
        </div>
      )}
    </>
  )
}
