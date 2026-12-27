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
    caption: 'Our shade-net breeding tanks and grow-out tubs in Nooluvally, Chembuchira.',
    image: '/images/real-farm/mfh-outdoor-tanks.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'red-jewel-pair',
    title: 'Red Jewel Cichlid Pair',
    category: 'Ornamental Fish',
    caption: 'Breeding pair of Red Jewel Cichlids straight from the farm tanks.',
    image: '/images/real-farm/mfh-red-jewel-pair.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'fry-school',
    title: 'Parent with Fry Batch',
    category: 'Baby Fish',
    caption: 'Parent cichlid watching over a fresh batch of baby fry in a planted tank.',
    image: '/images/real-farm/mfh-fry-school-cichlid.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'platinum-guppy',
    title: 'Platinum Dumbo Guppy',
    category: 'Ornamental Fish',
    caption: 'Close look at our Platinum White Dumbo Guppy line bred right here in Thrissur.',
    image: '/images/real-farm/mfh-platinum-guppy.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'platy-school',
    title: 'Sunset Platy Batch',
    category: 'Ornamental Fish',
    caption: 'Red-and-black platies swimming together in a planted community tank.',
    image: '/images/real-farm/mfh-platy-school.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'mosaic-guppy',
    title: 'Red Fancy Guppy',
    category: 'Ornamental Fish',
    caption: 'Outdoor-bred red guppy photographed in natural daylight.',
    image: '/images/real-farm/mfh-guppy-red-foliage.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'spotted-cichlid',
    title: 'Blue-Spotted Cichlid',
    category: 'Ornamental Fish',
    caption: 'Healthy cichlid showing clean blue-green spotting in hand.',
    image: '/images/real-farm/mfh-cichlid-spotted.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'guppy-tanks',
    title: 'Mixed Guppy Tank',
    category: 'Farm & Tanks',
    caption: 'Our largest outdoor tank kept for mixed guppy colonies.',
    image: '/images/real-farm/real_farm_07.jpg',
    sourceType: 'Farm Direct Photo',
  },
  {
    id: 'hero-pipe-scene',
    title: 'Inside the Breeding Tank',
    category: 'Baby Fish',
    caption: 'Frame from our farm tank video — breeder fish with newly hatched fry.',
    image: '/images/hero/hero-poster.jpg',
    sourceType: 'Owner Footage Frame',
  },
]
