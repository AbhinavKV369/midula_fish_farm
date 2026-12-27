import { FARM_INFO } from '@/data/farm'

export function buildWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ??
    `Hello Midhula Farm Hut! I would like to enquire about your ornamental fish and baby fish.`
  return `https://wa.me/${FARM_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
