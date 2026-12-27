'use client'

import Image from 'next/image'
import { cn } from '@/lib/utils'

interface BrandMarkProps {
  className?: string
  showSubtitle?: boolean
  theme?: 'dark' | 'light'
  compact?: boolean
}

export default function BrandMark({
  className,
  showSubtitle = true,
  theme = 'dark',
  compact = false,
}: BrandMarkProps) {
  const isLight = theme === 'light'

  return (
    <div className={cn('inline-flex items-center gap-3 group', className)}>
      {/* Official Midhula Farm Hut 3D Circular Medallion Logo */}
      <div
        className={cn(
          'relative rounded-full overflow-hidden shrink-0 transition-transform duration-300 group-hover:scale-105',
          isLight
            ? 'ring-2 ring-forest-800/30 border border-forest-900/20 shadow-[0_4px_16px_rgba(7,38,28,0.15)]'
            : 'ring-2 ring-lime-400/50 border border-white/20 shadow-[0_4px_20px_rgba(0,0,0,0.55)]',
          compact ? 'w-9 h-9' : 'w-11 h-11 sm:w-12 sm:h-12'
        )}
      >
        <Image
          src="/images/logo/midhula-farm-hut-logo.jpg"
          alt="Midhula Farm Hut Official Logo"
          fill
          sizes={compact ? '36px' : '48px'}
          className="object-cover scale-[1.08]"
          priority
        />
      </div>

      <div className="flex flex-col leading-tight select-none">
        <span
          className={cn(
            'font-serif font-bold tracking-[0.06em] transition-colors duration-300',
            compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl',
            isLight ? 'text-ink-900' : 'text-white'
          )}
        >
          MIDHULA
        </span>
        {showSubtitle && (
          <span
            className={cn(
              'font-sans text-[9px] sm:text-[10px] font-semibold tracking-[0.24em] uppercase mt-0.5 transition-colors duration-300',
              isLight ? 'text-forest-700' : 'text-lime-300'
            )}
          >
            Farm Hut · Thrissur
          </span>
        )}
      </div>
    </div>
  )
}

