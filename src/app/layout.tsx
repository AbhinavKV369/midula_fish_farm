import type { Metadata } from 'next'
import { Saira_Condensed } from 'next/font/google'
import SiteLoader from '@/components/ui/SiteLoader'
import SmoothScroll from '@/components/ui/SmoothScroll'
import { FARM_INFO } from '@/data/farm'
import './globals.css'

const SITE_URL = 'https://midhula-fish-farm.vercel.app'

const sairaCondensed = Saira_Condensed({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-saira-condensed',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Midhula Farm Hut | Ornamental & Edible Fishes - Retail & Wholesale in Thrissur, Kerala',
  description:
    'Find your need and feel the reality at Midhula Farm Hut. Ornamental and edible fishes at affordable prices in retail and wholesale. From Platinum Dumbo Guppies to Electric Blue Crayfish — Pan-India delivery from Nooluvally, Chembuchira, Thrissur, Kerala.',
  alternates: {
    canonical: '/',
  },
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
      'Ornamental and edible fishes at affordable prices in retail and wholesale. 4.7★ Google Maps rating, 91.2K+ YouTube subscribers. Pan-India delivery from Thrissur, Kerala.',
    url: SITE_URL,
    siteName: FARM_INFO.name,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/images/logo/midhula-farm-hut-logo.jpg',
        width: 640,
        height: 640,
        alt: 'Midhula Farm Hut Official Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Midhula Farm Hut | Find Your Need. Feel the Reality.',
    description:
      'Ornamental & edible fish bred at Nooluvally, Chembuchira, Thrissur, Kerala. Retail & wholesale with oxygen-packed Pan-India delivery.',
    images: ['/images/logo/midhula-farm-hut-logo.jpg'],
  },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: FARM_INFO.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/logo/midhula-farm-hut-logo.jpg`,
  telephone: FARM_INFO.phoneDisplay,
  email: FARM_INFO.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Nooluvally, Mupliyam – Chembuchira Road, Chembuchira',
    addressLocality: 'Thrissur',
    addressRegion: 'Kerala',
    postalCode: '680684',
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Su 00:00-23:59',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: String(FARM_INFO.googleMapsRating),
    reviewCount: String(FARM_INFO.googleMapsReviews),
  },
  sameAs: [
    FARM_INFO.youtubeUrl,
    FARM_INFO.instagramUrl,
    FARM_INFO.facebookUrl,
    FARM_INFO.justdialUrl,
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={sairaCondensed.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-cream-50 text-ink-900">
        <SiteLoader />
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}
