import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

interface WhatsAppButtonProps {
  message?: string
  label?: string
  variant?: 'solid' | 'outline'
  className?: string
}

export default function WhatsAppButton({
  message,
  label = 'Enquire on WhatsApp',
  variant = 'solid',
  className,
}: WhatsAppButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-semibold text-sm tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400',
        variant === 'solid'
          ? 'bg-lime-500 hover:bg-lime-400 text-forest-950 px-6 py-3.5 shadow-lg shadow-lime-500/20'
          : 'border border-white/45 bg-white/5 hover:bg-white hover:text-forest-950 text-white px-6 py-3.5 backdrop-blur-sm',
        className
      )}
    >
      <MessageCircle size={18} className="shrink-0" />
      <span>{label}</span>
    </a>
  )
}
