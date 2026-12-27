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
    tagline: 'Calm centerpiece fish',
    category: 'Cichlids',
    description:
      'Tall, finned freshwater fish that do best in taller planted tanks. Keep them with peaceful mid-sized tankmates.',
    temperament: 'Semi-peaceful',
    careLevel: 'Moderate',
    image: '/images/real-farm/fish-angelfish.jpg',
    featuredInRow: true,
    enquiryNote: 'Message on WhatsApp for sizes and current batch count.',
  },
  {
    id: 'guppy',
    name: 'Guppy',
    scientificName: 'Poecilia reticulata',
    tagline: 'Easy & fast breeding',
    category: 'Guppies',
    description:
      'Our main farm specialty. We breed Platinum Dumbo, Magenta, Black Metal Lace Ribbon, and Red lines — hardy fish that settle fast into home tanks.',
    temperament: 'Peaceful community',
    careLevel: 'Beginner friendly',
    image: '/images/real-farm/mfh-guppy-red-foliage.jpg',
    featuredInRow: true,
    enquiryNote: 'Ask on WhatsApp for current strains, pairs, and bulk pricing.',
  },
  {
    id: 'betta',
    name: 'Betta Fish',
    scientificName: 'Betta splendens',
    tagline: 'Bold single-tank fish',
    category: 'Others',
    description:
      'Bright, active fighter fish raised for clean fins and steady color. Best kept alone in a filtered 5-gallon or larger tank.',
    temperament: 'Keep singly',
    careLevel: 'Easy',
    image: '/images/real-farm/fish-betta.jpg',
    featuredInRow: true,
    enquiryNote: 'Message on WhatsApp for available colors and tail types.',
  },
  {
    id: 'neon-tetra',
    name: 'Neon Tetra',
    scientificName: 'Paracheirodon innesi',
    tagline: 'Peaceful schooling fish',
    category: 'Community',
    description:
      'Small, bright schooling fish that look best in groups of 6 or more. A solid match for calm planted tanks.',
    temperament: 'Peaceful schooling',
    careLevel: 'Easy',
    image: '/images/real-farm/mfh-red-tetra-collage.jpg',
    featuredInRow: true,
    enquiryNote: 'Ask on WhatsApp for group pricing and stock.',
  },
  {
    id: 'goldfish',
    name: 'Goldfish',
    scientificName: 'Carassius auratus',
    tagline: 'Classic coldwater favorite',
    category: 'Others',
    description:
      'Hardy, friendly fish that do well in spacious tanks or backyard ponds with good filtration and cool, clean water.',
    temperament: 'Peaceful',
    careLevel: 'Easy',
    image: '/images/real-farm/fish-goldfish.jpg',
    featuredInRow: true,
    enquiryNote: 'Ask on WhatsApp for current sizes and batch stock.',
  },
  {
    id: 'platy',
    name: 'Platy',
    scientificName: 'Xiphophorus maculatus',
    tagline: 'Hardy community fish',
    category: 'Community',
    description:
      'Easy livebearers in sunset, red, and Mickey Mouse patterns. Great for beginners and mixed community aquariums.',
    temperament: 'Peaceful community',
    careLevel: 'Beginner friendly',
    image: '/images/real-farm/mfh-platy-school.jpg',
    featuredInRow: false,
    enquiryNote: 'Check on WhatsApp for current colors and pair counts.',
  },
  {
    id: 'swordtail',
    name: 'Swordtail',
    scientificName: 'Xiphophorus hellerii',
    tagline: 'Active orange swimmer',
    category: 'Community',
    description:
      'Lively livebearers — mature males grow a sharp tail extension. Give them open swimming space and a secure lid.',
    temperament: 'Active community',
    careLevel: 'Easy',
    image: '/images/real-farm/real_farm_09.jpg',
    featuredInRow: false,
    enquiryNote: 'Ask on WhatsApp for available swordtail lines.',
  },
  {
    id: 'molly',
    name: 'Molly',
    scientificName: 'Poecilia sphenops',
    tagline: 'Clean, steady livebearer',
    category: 'Community',
    description:
      'Tough, adaptable fish that also nibble soft algae. Works well in home tanks and outdoor tubs.',
    temperament: 'Peaceful community',
    careLevel: 'Beginner friendly',
    image: '/images/real-farm/real_farm_04.jpg',
    featuredInRow: false,
    enquiryNote: 'Ask on WhatsApp for current batches and fry.',
  },
  {
    id: 'discus',
    name: 'Discus',
    scientificName: 'Symphysodon',
    tagline: 'Warm-water show cichlid',
    category: 'Cichlids',
    description:
      'Flat, patterned cichlids best for keepers who can maintain warm, clean water and regular water changes.',
    temperament: 'Peaceful cichlid',
    careLevel: 'Intermediate',
    image: '/images/real-farm/mfh-cichlid-spotted.jpg',
    featuredInRow: false,
    enquiryNote: 'Message on WhatsApp for stock updates and tank tips.',
  },
  {
    id: 'red-jewel-cichlid',
    name: 'Red Jewel Cichlid',
    scientificName: 'Hemichromis lifalili',
    tagline: 'Bright outdoor breeder',
    category: 'Cichlids',
    description:
      'Rich red cichlids with metallic blue speckles. Hardy breeders that protect their eggs and fry well.',
    temperament: 'Semi-aggressive',
    careLevel: 'Moderate',
    image: '/images/real-farm/mfh-red-jewel-pair.jpg',
    featuredInRow: false,
    enquiryNote: 'Ask on WhatsApp for pairs, juveniles, and bulk orders.',
  },
  {
    id: 'glofish',
    name: 'Glofish',
    scientificName: 'Danio rerio',
    tagline: 'Bright fluorescent colors',
    category: 'Others',
    description:
      'Active schooling fish in bright red, green, orange, and blue shades that stand out under aquarium lighting.',
    temperament: 'Peaceful schooling',
    careLevel: 'Easy',
    image: '/images/real-farm/mfh-red-tetra-collage.jpg',
    featuredInRow: false,
    enquiryNote: 'Check on WhatsApp for available colors.',
  },
  {
    id: 'zebra-fish',
    name: 'Zebra Fish',
    scientificName: 'Danio rerio',
    tagline: 'Fast striped shoaler',
    category: 'Community',
    description:
      'Energetic top swimmers, including Green Zebra lines. Very tough fish that handle beginner tanks well.',
    temperament: 'Peaceful schooling',
    careLevel: 'Easy',
    image: '/images/real-farm/real_farm_08.jpg',
    featuredInRow: false,
    enquiryNote: 'Message on WhatsApp for current batch availability.',
  },
  {
    id: 'electric-blue-crayfish',
    name: 'Electric Blue Crayfish',
    scientificName: 'Procambarus alleni',
    tagline: 'Hard-shell blue lobster',
    category: 'Crustaceans',
    description:
      'Bright blue freshwater crayfish that stay active along the tank floor. Provide hiding pipes and a tight lid.',
    temperament: 'Semi-aggressive',
    careLevel: 'Moderate',
    image: '/images/real-farm/real_farm_01.jpg',
    featuredInRow: false,
    enquiryNote: 'Ask on WhatsApp for sizes and tank setup notes.',
  },
  {
    id: 'gold-crayfish',
    name: 'Gold Crayfish',
    scientificName: 'Procambarus clarkii',
    tagline: 'Golden bottom dweller',
    category: 'Crustaceans',
    description:
      'Hardy golden-orange crayfish that scavenge leftover food. Best kept with caves or clay pipes.',
    temperament: 'Semi-aggressive',
    careLevel: 'Moderate',
    image: '/images/real-farm/real_farm_01.jpg',
    featuredInRow: false,
    enquiryNote: 'Ask on WhatsApp for current availability.',
  },
  {
    id: 'white-crayfish',
    name: 'White Crayfish',
    scientificName: 'Procambarus sp.',
    tagline: 'Clean pearl-white strain',
    category: 'Crustaceans',
    description:
      'Unusual white crayfish that stand out well against dark sand and green plants. Keep singly or with hiding spots.',
    temperament: 'Semi-aggressive',
    careLevel: 'Moderate',
    image: '/images/real-farm/real_farm_01.jpg',
    featuredInRow: false,
    enquiryNote: 'Ask on WhatsApp for current sizes and stock.',
  },
  {
    id: 'shrimp',
    name: 'Freshwater Shrimp',
    scientificName: 'Neocaridina davidi',
    tagline: 'Algae-eating tank crew',
    category: 'Crustaceans',
    description:
      'Small, peaceful dwarf shrimp that graze algae and leftover feed in planted tanks. Avoid housing with large fish.',
    temperament: 'Peaceful',
    careLevel: 'Easy',
    image: '/images/real-farm/mfh-shrimp-clear.jpg',
    featuredInRow: false,
    enquiryNote: 'Message on WhatsApp for current colors and colony packs.',
  },
]
