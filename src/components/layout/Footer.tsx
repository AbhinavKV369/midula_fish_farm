'use client'

import { FormEvent, useState } from 'react'
import { ArrowUp, Mail, MapPin, MessageCircle, Star } from 'lucide-react'
import BrandMark from '@/components/ui/BrandMark'
import { InstagramIcon, YouTubeIcon } from '@/components/ui/SocialIcons'
import { FARM_INFO, SOCIAL_METRICS } from '@/data/farm'
import { buildWhatsAppUrl } from '@/lib/utils'

export default function Footer() {
  const [cityOrVariety, setCityOrVariety] = useState('')

  const handleQuickEnquiry = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const detail = cityOrVariety.trim()
      ? `Hi ${FARM_INFO.founder}, I'm looking for: ${cityOrVariety.trim()}. Please share stock availability & Pan-India courier options.`
      : `Hi ${FARM_INFO.founder}, I'd like current stock availability & Pan-India courier options.`
    window.open(buildWhatsAppUrl(detail), '_blank', 'noopener,noreferrer')
    setCityOrVariety('')
  }

  return (
    <footer className="relative bg-forest-950 text-cream-100 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand & Community Links */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark showSubtitle />
            <p className="text-sm text-cream-200/75 leading-relaxed max-w-sm">
              {FARM_INFO.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={FARM_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Midhula Farm Hut on YouTube"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:border-lime-400 hover:text-lime-400 flex items-center justify-center transition-colors"
              >
                <YouTubeIcon size={16} />
              </a>
              <a
                href={FARM_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Midhula Farm Hut on Instagram"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:border-lime-400 hover:text-lime-400 flex items-center justify-center transition-colors"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={FARM_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 bg-white/5 hover:border-lime-400 hover:text-lime-400 px-3 py-1.5 text-xs font-medium transition-colors"
              >
                Facebook
              </a>
              <a
                href={FARM_INFO.justdialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 bg-white/5 hover:border-lime-400 hover:text-lime-400 px-3 py-1.5 text-xs font-medium transition-colors"
              >
                Justdial {FARM_INFO.justdialRating.toFixed(1)}★
              </a>
            </div>
          </div>

          {/* Quick Section Anchors */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-lime-300">
              Navigate
            </p>
            <ul className="space-y-2.5 text-sm text-cream-200/80">
              <li>
                <a href="#about" className="hover:text-lime-300 transition-colors">
                  The Farm
                </a>
              </li>
              <li>
                <a href="#fish" className="hover:text-lime-300 transition-colors">
                  Our Fish
                </a>
              </li>
              <li>
                <a href="#baby-fish" className="hover:text-lime-300 transition-colors">
                  Baby Fish Care
                </a>
              </li>
              <li>
                <a href="#breeding" className="hover:text-lime-300 transition-colors">
                  Breeding Stages
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-lime-300 transition-colors">
                  Farm Gallery
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-lime-300 transition-colors">
                  Shipping &amp; DOA
                </a>
              </li>
            </ul>
          </div>

          {/* Farm Location, Hours & Direct Contact */}
          <div className="lg:col-span-3 space-y-3 text-sm text-cream-200/80">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-lime-300">
              Visit &amp; Contact
            </p>
            <p className="flex items-start gap-2 leading-relaxed">
              <MapPin size={16} className="text-lime-400 shrink-0 mt-1" />
              <span>{FARM_INFO.fullAddress}</span>
            </p>
            <p className="text-xs text-cream-200/70 pl-6">
              {FARM_INFO.operatingHours} · Founder: {FARM_INFO.founder}
            </p>
            <p className="flex items-center gap-2">
              <Mail size={15} className="text-lime-400 shrink-0" />
              <a
                href={`mailto:${FARM_INFO.email}`}
                className="hover:text-lime-300 transition-colors"
              >
                {FARM_INFO.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <MessageCircle size={15} className="text-lime-400 shrink-0" />
              <a
                href={buildWhatsAppUrl(
                  `Hi ${FARM_INFO.founder}, checking stock availability from your website.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-lime-300 transition-colors font-medium text-white"
              >
                {FARM_INFO.phoneDisplay} / {FARM_INFO.secondaryPhoneDisplay}
              </a>
            </p>
          </div>

          {/* Direct WhatsApp Stock Enquiry */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-lime-300">
              Quick WhatsApp Enquiry
            </p>
            <p className="text-xs text-cream-200/75 leading-relaxed">
              Type the variety and your delivery city to open a direct chat with{' '}
              {FARM_INFO.founder}, or follow {SOCIAL_METRICS.youtube.videos} tutorials on{' '}
              {FARM_INFO.youtubeHandle}.
            </p>

            <form onSubmit={handleQuickEnquiry} className="flex flex-col gap-2.5">
              <input
                type="text"
                maxLength={140}
                value={cityOrVariety}
                onChange={(e) => setCityOrVariety(e.target.value)}
                placeholder="e.g. Guppies &amp; Shrimp · Hyderabad"
                aria-label="Variety or delivery city for WhatsApp enquiry"
                className="w-full rounded-full bg-white/5 border border-white/15 px-4 py-2.5 text-xs text-white placeholder:text-cream-200/45 focus:outline-none focus:border-lime-400"
              />
              <button
                type="submit"
                className="rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 font-semibold text-xs py-2.5 transition-colors"
              >
                Ask on WhatsApp
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright + Rating Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-200/60">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              © {new Date().getFullYear()} {FARM_INFO.name}. All rights reserved.
            </span>
            <span className="inline-flex items-center gap-1 text-lime-300/90">
              <Star size={12} className="fill-lime-300 text-lime-300" />
              {FARM_INFO.googleMapsRating}★ Google ({FARM_INFO.googleMapsReviews}+) ·{' '}
              {FARM_INFO.justdialRating.toFixed(1)}★ Justdial ({FARM_INFO.justdialRatings}+)
            </span>
          </div>

          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 hover:border-lime-400 hover:text-lime-300 px-3.5 py-1.5 text-cream-100 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
