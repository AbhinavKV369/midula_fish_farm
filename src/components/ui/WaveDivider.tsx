import { cn } from '@/lib/utils'

interface WaveDividerProps {
  /** Background color of the incoming section below */
  fill: string
  variant?: 'sweep-right' | 'sweep-left' | 'gentle-arc'
  className?: string
}

export default function WaveDivider({
  fill,
  variant = 'sweep-right',
  className,
}: WaveDividerProps) {
  const paths: Record<NonNullable<WaveDividerProps['variant']>, string> = {
    'sweep-right': 'M0,56 C340,96 780,6 1440,52 L1440,96 L0,96 Z',
    'sweep-left': 'M0,48 C460,4 960,92 1440,36 L1440,96 L0,96 Z',
    'gentle-arc': 'M0,64 C480,10 960,10 1440,64 L1440,96 L0,96 Z',
  }

  return (
    <div
      className={cn('w-full overflow-hidden leading-none pointer-events-none select-none -mb-px', className)}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 md:h-20 block"
      >
        <path d={paths[variant]} fill={fill} />
      </svg>
    </div>
  )
}
