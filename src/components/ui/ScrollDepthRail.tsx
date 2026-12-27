'use client'

import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

export default function ScrollDepthRail() {
  const [showFloatingCta, setShowFloatingCta] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingCta(window.scrollY > window.innerHeight * 0.72)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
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

  return (
    <div
      className={cn(
        'fixed bottom-5 right-5 z-40 transition-all duration-300',
        showFloatingCta && !footerVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      )}
    >
      <a
        href={buildWhatsAppUrl(
          'Hi Midhun, I visited the Midhula Farm Hut website and would like current stock & Pan-India courier availability.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Inquire on WhatsApp"
        className="group relative inline-flex items-center gap-2.5 rounded-full bg-forest-900/95 backdrop-blur-md border border-lime-400/40 pl-3.5 pr-4 py-2.5 text-xs font-semibold text-white shadow-[0_14px_34px_rgba(4,24,18,0.38)] hover:bg-lime-400 hover:text-forest-950 transition-colors"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-lime-400 group-hover:bg-forest-950" />
        </span>
        <MessageCircle size={15} />
        <span className="hidden sm:inline">Live Stock &amp; Shipping</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>
    </div>
  )
}
