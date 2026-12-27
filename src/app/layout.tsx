import type { Metadata } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import SiteLoader from '@/components/ui/SiteLoader'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Midhula Farm Hut | Ornamental & Edible Fishes - Retail & Wholesale in Thrissur, Kerala',
  description:
    'Find your need and feel the reality at Midhula Farm Hut. Ornamental and edible fishes at affordable prices in retail and wholesale. From Platinum Dumbo Guppies to Electric Blue Crayfish — Pan-India delivery from Nooluvally, Chembuchira, Thrissur, Kerala.',
  icons: {
    icon: '/images/logo/midhula-farm-hut-logo.jpg',
    shortcut: '/images/logo/midhula-farm-hut-logo.jpg',
    apple: '/images/logo/midhula-farm-hut-logo.jpg',
  },
  keywords: [
    'Midhula Farm Hut',
    'ornamental fish Thrissur',
    'baby fish Kerala',
    'fish breeding farm Chembuchira',
    'Platinum Dumbo Guppy',
    'Electric Blue Crayfish',
    'Red Jewel Cichlid',
    'retail wholesale fish Kerala',
    'Pan-India fish delivery',
    'guppy betta angelfish Kerala',
  ],
  openGraph: {
    title: 'Midhula Farm Hut | Find Your Need. Feel the Reality.',
    description:
      'Ornamental and edible fishes at affordable prices in retail and wholesale. 4.7★ Google Maps rating, 91K+ YouTube subscribers. Pan-India delivery from Thrissur, Kerala.',
    type: 'website',
    locale: 'en_IN',
    images: ['/images/logo/midhula-farm-hut-logo.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-cream-50 text-ink-900">
        <SiteLoader />
        {children}
      </body>
    </html>
  )
}
