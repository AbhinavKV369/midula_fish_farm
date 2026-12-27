import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'dark' | 'outline-light' | 'outline-dark'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 disabled:opacity-60'

    const variants = {
      primary:
        'bg-lime-500 text-forest-950 hover:bg-lime-400 shadow-lg shadow-lime-500/20',
      dark: 'bg-forest-900 text-ivory-50 hover:bg-forest-800 shadow-lg shadow-forest-950/20',
      'outline-light':
        'border border-white/45 bg-white/5 text-white hover:bg-white hover:text-forest-950 backdrop-blur-sm',
      'outline-dark':
        'border border-forest-900/30 text-forest-900 hover:bg-forest-900 hover:text-ivory-50',
    }

    const sizes = {
      sm: 'px-4 py-2 text-xs',
      md: 'px-6 py-3 text-sm',
      lg: 'px-8 py-4 text-sm sm:text-base',
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
