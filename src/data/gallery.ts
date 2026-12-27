export type GalleryCategory = 'All' | 'Farm & Tanks' | 'Ornamental Fish' | 'Baby Fish'

export interface GalleryItem {
  id: string
  title: string
  category: Exclude<GalleryCategory, 'All'>
  caption: string
  image: string
  sourceType: 'Farm Direct Photo' | 'Owner Footage Frame'
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Farm & Tanks',
  'Ornamental Fish',
  'Baby Fish',
]

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'breeding-racks',
    title: 'Outdoor Breeding Tanks',
    category: 'Farm & Tanks',
    caption: 'Greenhouse breeding tanks and rearing tubs under shade net at Midhula Farm Hut, Chembuchira.',
    image: '/images/real-farm/mfh-outdoor-tanks.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'red-jewel-pair',
    title: 'Red Jewel Cichlid Pair',
    category: 'Ornamental Fish',
    caption: 'High-clarity close-up of our vibrant Red Jewel Cichlid breeding pair raised on the farm.',
    image: '/images/real-farm/mfh-red-jewel-pair.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'fry-school',
    title: 'Parent Guarding Fry Shoal',
    category: 'Baby Fish',
    caption: 'Golden cichlid parent watching over dozens of healthy home-bred fry in a planted tank.',
    image: '/images/real-farm/mfh-fry-school-cichlid.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'platinum-guppy',
    title: 'Platinum Dumbo Guppy',
    category: 'Ornamental Fish',
    caption: 'Ultra-clear hand portrait of our prized Platinum White Dumbo Guppy strain at Midhula Farm Hut.',
    image: '/images/real-farm/mfh-platinum-guppy.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'platy-school',
    title: 'Sunset Platy School',
    category: 'Ornamental Fish',
    caption: 'Thriving colony of red-and-black platies schooling among lush aquatic plants.',
    image: '/images/real-farm/mfh-platy-school.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'mosaic-guppy',
    title: 'Red Fancy Guppy',
    category: 'Ornamental Fish',
    caption: 'Vibrant farm-bred fancy guppy photographed against natural green foliage.',
    image: '/images/real-farm/mfh-guppy-red-foliage.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'spotted-cichlid',
    title: 'Turquoise Spotted Cichlid',
    category: 'Ornamental Fish',
    caption: 'Rich metallic blue-green speckling on healthy farm-raised cichlid stock.',
    image: '/images/real-farm/mfh-cichlid-spotted.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'guppy-tanks',
    title: 'Largest Mixed Guppy Tank',
    category: 'Farm & Tanks',
    caption: 'Expansive natural outdoor tank designed for vigorous, healthy livebearer colonies.',
    image: '/images/real-farm/real_farm_07.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'hero-pipe-scene',
    title: 'Emerging Underwater Tank',
    category: 'Baby Fish',
    caption: 'Authentic underwater footage from Midhula Farm Hut: pale breeder emerging amidst tiny fry.',
    image: '/images/hero/hero-poster.jpg',
    sourceType: 'Owner Footage Frame',
  },
]
