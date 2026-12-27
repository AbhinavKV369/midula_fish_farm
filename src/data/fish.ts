export type FishCategory = 'All' | 'Community' | 'Cichlids' | 'Guppies' | 'Crustaceans' | 'Others'

export interface FishSpecies {
  id: string
  name: string
  scientificName: string
  tagline: string
  category: Exclude<FishCategory, 'All'>
  description: string
  temperament: string
  careLevel: string
  image: string
  featuredInRow?: boolean
  enquiryNote: string
}

export const FISH_CATEGORIES: FishCategory[] = [
  'All',
  'Community',
  'Cichlids',
  'Guppies',
  'Crustaceans',
  'Others',
]

export const FISH_SPECIES: FishSpecies[] = [
  {
    id: 'angelfish',
    name: 'Angelfish',
    scientificName: 'Pterophyllum scalare',
    tagline: 'Elegant Beauty',
    category: 'Cichlids',
    description:
      'Iconic triangular silhouette and tall sweeping fins that bring quiet vertical grace to planted freshwater aquariums.',
    temperament: 'Semi-peaceful',
    careLevel: 'Moderate',
    image: '/images/real-farm/fish-angelfish.jpg',
    featuredInRow: true,
    enquiryNote: 'Enquire on WhatsApp for current batch availability & sizes.',
  },
  {
    id: 'guppy',
    name: 'Guppy',
    scientificName: 'Poecilia reticulata',
    tagline: 'Tiny Wonder',
    category: 'Guppies',
    description:
      'Lively livebearers celebrated for radiant mosaic tails, active swimming, and energetic fry production. Available in Platinum Dumbo, Majantha, Black Metal Lace Ribbon, and Red varieties.',
    temperament: 'Peaceful community',
    careLevel: 'Beginner friendly',
    image: '/images/real-farm/mfh-guppy-red-foliage.jpg',
    featuredInRow: true,
    enquiryNote: 'Enquire on WhatsApp for current strains and baby fry availability.',
  },
  {
    id: 'betta',
    name: 'Betta Fish',
    scientificName: 'Betta splendens',
    tagline: 'Royal Grace',
    category: 'Others',
    description:
      'Expressive jewel-toned fins and unmistakable personality, bred for strong finnage and rich natural coloration.',
    temperament: 'Solitary centerpiece',
    careLevel: 'Easy to moderate',
    image: '/images/real-farm/fish-betta.jpg',
    featuredInRow: true,
    enquiryNote: 'Enquire on WhatsApp for current colors and tail forms.',
  },
  {
    id: 'neon-tetra',
    name: 'Neon Tetra',
    scientificName: 'Paracheirodon innesi',
    tagline: 'Vibrant Glow',
    category: 'Community',
    description:
      'Iridescent electric-blue and crimson schooling fish that move in shimmering unison through lush greenery.',
    temperament: 'Peaceful shoaling',
    careLevel: 'Easy',
    image: '/images/real-farm/mfh-red-tetra-collage.jpg',
    featuredInRow: true,
    enquiryNote: 'Enquire on WhatsApp for group sizes and availability.',
  },
  {
    id: 'goldfish',
    name: 'Goldfish',
    scientificName: 'Carassius auratus',
    tagline: 'Timeless Charm',
    category: 'Others',
    description:
      'Classic golden-orange swimmers with flowing tails, admired across generations for calm, friendly movement.',
    temperament: 'Peaceful',
    careLevel: 'Easy',
    image: '/images/real-farm/fish-goldfish.jpg',
    featuredInRow: true,
    enquiryNote: 'Enquire on WhatsApp for sizes and batch status.',
  },
  {
    id: 'platy',
    name: 'Platy',
    scientificName: 'Xiphophorus maculatus',
    tagline: 'Warm Sunburst',
    category: 'Community',
    description:
      'Gentle, resilient livebearers in warm coral and sunset hues—ideal companions for planted community aquariums.',
    temperament: 'Peaceful community',
    careLevel: 'Beginner friendly',
    image: '/images/real-farm/mfh-platy-school.jpg',
    featuredInRow: false,
    enquiryNote: 'Enquire on WhatsApp for current availability.',
  },
  {
    id: 'swordtail',
    name: 'Swordtail',
    scientificName: 'Xiphophorus hellerii',
    tagline: 'Swift Grace',
    category: 'Community',
    description:
      'Energetic bright-orange swimmers recognized by the distinctive trailing sword-like lower fin on mature males.',
    temperament: 'Active community',
    careLevel: 'Easy',
    image: '/images/real-farm/real_farm_09.jpg',
    featuredInRow: false,
    enquiryNote: 'Enquire on WhatsApp for current availability.',
  },
  {
    id: 'molly',
    name: 'Molly',
    scientificName: 'Poecilia sphenops',
    tagline: 'Silky Flow',
    category: 'Community',
    description:
      'Adaptable, active livebearers prized by hobbyists and breeders alike for hardy temperament and sleek contrast.',
    temperament: 'Peaceful community',
    careLevel: 'Beginner friendly',
    image: '/images/real-farm/real_farm_04.jpg',
    featuredInRow: false,
    enquiryNote: 'Enquire on WhatsApp for current batches and baby fish.',
  },
  {
    id: 'discus',
    name: 'Discus',
    scientificName: 'Symphysodon',
    tagline: 'Living Jewel',
    category: 'Cichlids',
    description:
      'Regal, deeply patterned tropical cichlids famed for luminous turquoise striations and calm, stately movement.',
    temperament: 'Peaceful shoaling cichlid',
    careLevel: 'Dedicated care',
    image: '/images/real-farm/mfh-cichlid-spotted.jpg',
    featuredInRow: false,
    enquiryNote: 'Enquire on WhatsApp for current availability and guidance.',
  },
  {
    id: 'red-jewel-cichlid',
    name: 'Red Jewel Cichlid',
    scientificName: 'Hemichromis lifalili',
    tagline: 'Vibrant Jewel',
    category: 'Cichlids',
    description:
      'Striking red and orange cichlids with jewel-like patterns, known for their bold colors and active behavior.',
    temperament: 'Semi-aggressive',
    careLevel: 'Moderate',
    image: '/images/real-farm/mfh-red-jewel-pair.jpg',
    featuredInRow: false,
    enquiryNote: 'Enquire on WhatsApp for current availability.',
  },
  {
    id: 'glofish',
    name: 'Glofish',
    scientificName: 'Danio rerio (genetically modified)',
    tagline: 'Neon Glow',
    category: 'Others',
    description:
      'Genetically enhanced fish that fluoresce under blue light, available in vibrant neon colors for stunning aquarium displays.',
    temperament: 'Peaceful schooling',
    careLevel: 'Easy',
    image: '/images/real-farm/mfh-red-tetra-collage.jpg',
    featuredInRow: false,
    enquiryNote: 'Enquire on WhatsApp for current color varieties.',
  },
  {
    id: 'zebra-fish',
    name: 'Zebra Fish',
    scientificName: 'Danio rerio',
    tagline: 'Striped Speed',
    category: 'Community',
    description:
      'Active striped schooling fish, including Green Zebra varieties, perfect for community tanks with their energetic swimming.',
    temperament: 'Peaceful schooling',
    careLevel: 'Easy',
    image: '/images/real-farm/real_farm_08.jpg',
    featuredInRow: false,
    enquiryNote: 'Enquire on WhatsApp for current availability.',
  },
  {
    id: 'electric-blue-crayfish',
    name: 'Electric Blue Crayfish',
    scientificName: 'Procambarus alleni',
    tagline: 'Blue Beauty',
    category: 'Crustaceans',
    description:
      'Stunning electric blue crayfish that add unique color and personality to aquariums. Fascinating scavengers and bottom dwellers.',
    temperament: 'Semi-aggressive',
    careLevel: 'Moderate',
    image: '/images/real-farm/real_farm_01.jpg',
    featuredInRow: false,
    enquiryNote: 'Enquire on WhatsApp for current availability.',
  },
  {
    id: 'gold-crayfish',
    name: 'Gold Crayfish',
    scientificName: 'Procambarus clarkii',
    tagline: 'Golden Scavenger',
    category: 'Crustaceans',
    description:
      'Beautiful golden-hued crayfish that serve as excellent tank cleaners and fascinating creatures to observe.',
    temperament: 'Semi-aggressive',
    careLevel: 'Moderate',
    image: '/images/real-farm/real_farm_01.jpg',
    featuredInRow: false,
    enquiryNote: 'Enquire on WhatsApp for current availability.',
  },
  {
    id: 'white-crayfish',
    name: 'White Crayfish',
    scientificName: 'Procambarus sp.',
    tagline: 'Pearl White',
    category: 'Crustaceans',
    description:
      'Rare and elegant white crayfish that bring a unique aesthetic to aquarium setups with their pristine coloration.',
    temperament: 'Semi-aggressive',
    careLevel: 'Moderate',
    image: '/images/real-farm/real_farm_01.jpg',
    featuredInRow: false,
    enquiryNote: 'Enquire on WhatsApp for current availability.',
  },
  {
    id: 'shrimp',
    name: 'Freshwater Shrimp',
    scientificName: 'Neocaridina davidi',
    tagline: 'Tiny Cleaners',
    category: 'Crustaceans',
    description:
      'Colorful freshwater shrimp available in various varieties. Excellent algae eaters and tank cleaners for planted aquariums.',
    temperament: 'Peaceful',
    careLevel: 'Easy',
    image: '/images/real-farm/mfh-shrimp-clear.jpg',
    featuredInRow: false,
    enquiryNote: 'Enquire on WhatsApp for current varieties and availability.',
  },
]
