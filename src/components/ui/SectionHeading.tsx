import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  theme?: 'light' | 'dark'
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  theme = 'light',
  align = 'left',
  className,
}: SectionHeadingProps) {
  const isDark = theme === 'dark'

  return (
    <div className={cn(align === 'center' && 'text-center mx-auto', className)}>
      {eyebrow && (
        <div
          className={cn(
            'inline-flex items-center gap-3 mb-4',
            align === 'center' && 'justify-center'
          )}
        >
          <span className="h-[2px] w-7 bg-lime-500 rounded-full" aria-hidden="true" />
          <span
            className={cn(
              'font-sans text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase',
              isDark ? 'text-lime-400' : 'text-forest-700'
            )}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={cn(
          'font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.12] tracking-tight text-balance',
          isDark ? 'text-ivory-50' : 'text-ink-900'
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            'mt-4 font-sans text-base sm:text-lg leading-relaxed max-w-2xl',
            align === 'center' && 'mx-auto',
            isDark ? 'text-ivory-100/75' : 'text-ink-700'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
