export const FARM_INFO = {
  name: 'Midhula Farm Hut',
  tagline: 'Find Your Need. Feel the Reality. — Ornamental and edible fishes at affordable prices in retail and wholesale.',
  shortLocation: 'Nooluvally, Chembuchira, Thrissur, Kerala',
  fullAddress: 'Nooluvally, Mupliyam – Chembuchira Road, Chembuchira, Thrissur, Kerala 680684, India',
  phoneDisplay: '+91 81291 20437',
  secondaryPhoneDisplay: '+91 86064 28768',
  whatsappNumber: '918129120437',
  email: 'midhulafarmhut@gmail.com',
  operatingHours: 'Open 24 Hours, Monday – Sunday',
  founder: 'Midhun',
  founderInstagram: 'https://www.instagram.com/t_a_l_l___b_u_d_d_y/',
  founderInstagramHandle: '@t_a_l_l___b_u_d_d_y',
  instagramUrl: 'https://www.instagram.com/midhula_farm_hut/',
  instagramHandle: '@midhula_farm_hut',
  youtubeUrl: 'https://www.youtube.com/@Midhula_Farm_Hut',
  youtubeHandle: '@Midhula_Farm_Hut',
  facebookUrl: 'https://www.facebook.com/MidhulaFarmHut',
  justdialUrl: 'https://www.justdial.com/Thrissur/Midhula-Farm-Hut-Nooluvally/080PXX80-XX80-180928151944K9B9_BZDET',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Midhula+Farm+Hut+Thrissur',
  googleMapsRating: 4.7,
  googleMapsReviews: 120,
  justdialRating: 5.0,
  justdialRatings: 121,
  facebookRecommendation: 100,
  facebookReviews: 6,
} as const

export const BREEDING_STAGES = [
  {
    step: '01',
    title: 'Breeding',
    shortTitle: '1. Breeding',
    image: '/images/real-farm/mfh-guppy-red-foliage.jpg',
    summary:
      'Careful pairing of healthy parent stock in clean, calm breeding tanks suited to each species.',
    detail: 'Selected broodstock conditioned with balanced nutrition and steady water parameters.',
  },
  {
    step: '02',
    title: 'Hatching',
    shortTitle: '2. Hatching',
    image: '/images/real-farm/mfh-outdoor-tanks.jpg',
    summary:
      'Close observation through spawning and egg incubation with gentle aeration and clean water.',
    detail: 'Protected environment helping eggs develop cleanly with minimal disturbance.',
  },
  {
    step: '03',
    title: 'Fry Development',
    shortTitle: '3. Fry Development',
    image: '/images/real-farm/mfh-fry-school-cichlid.jpg',
    summary:
      'Nurturing newly hatched baby fish with live artemia feeds and dedicated nursery tanks.',
    detail: 'Structured early feeding and gentle tank maintenance for active, resilient fry.',
  },
  {
    step: '04',
    title: 'Fish Availability',
    shortTitle: '4. Fish Availability',
    image: '/images/real-farm/mfh-platinum-guppy.jpg',
    summary:
      'Healthy, well-colored juvenile and mature fish ready for enquiry directly with the farm.',
    detail: 'Reach out on WhatsApp to check current batches and seasonal varieties.',
  },
] as const

export const AQUATIC_PILLARS = [
  {
    index: '01',
    title: 'Our Fish',
    subtitle: 'Ornamental Varieties',
    description:
      'Graceful angelfish, vibrant guppies, flowing bettas, schooling tetras, and peaceful community favorites.',
    image: '/images/real-farm/mfh-guppy-red-foliage.jpg',
    href: '#fish',
    cta: 'Browse varieties',
  },
  {
    index: '02',
    title: 'Baby Fish',
    subtitle: 'Fry & Early Growth',
    description:
      'Active schools of home-bred fry raised on careful live nutrition from day one in dedicated nursery tanks.',
    image: '/images/real-farm/mfh-fry-school-cichlid.jpg',
    href: '#baby-fish',
    cta: 'Explore baby fish',
  },
  {
    index: '03',
    title: 'Fish Breeding',
    subtitle: 'Farm Care & Guidance',
    description:
      'Hands-on Thrissur farm practices spanning conditioning, hatching, artemia care, and tank readiness.',
    image: '/images/real-farm/mfh-outdoor-tanks.jpg',
    href: '#breeding',
    cta: 'See the journey',
  },
] as const

export const SHIPPING_INFO = {
  availability: 'Pan-India Courier Delivery',
  coverage: 'Live fish and live aquatic plants shipped to out-of-state cities including Hyderabad and across India',
  packaging: 'Secure packaging with oxygen and temperature control for safe transit',
  doaPolicy: 'Clear DOA (Dead on Arrival) terms - contact immediately upon delivery for any issues',
  transitNote: 'Courier delays may occur; we recommend choosing express shipping for live animals',
  tracking: 'Tracking provided for all shipments',
} as const

export const TESTIMONIALS = [
  {
    id: 'google-maps',
    platform: 'Google Maps',
    rating: 4.7,
    totalReviews: 120,
    highlight: 'Excellent fish quality and polite communication',
    quote: 'Healthy fish, great packaging, and very helpful breeding guidance from Midhun.',
  },
  {
    id: 'justdial',
    platform: 'Justdial',
    rating: 5.0,
    totalReviews: 121,
    highlight: 'Perfect 5-star rating across all reviews',
    quote: 'Best fish farm in Thrissur! Affordable prices and amazing variety of guppies and ornamental fish.',
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    rating: 100,
    totalReviews: 6,
    highlight: '100% recommendation rate',
    quote: 'Received my order in Hyderabad - fish arrived healthy and active. Highly recommend Midhula Farm Hut!',
  },
] as const

export const SOCIAL_METRICS = {
  youtube: {
    subscribers: '91.2K+',
    videos: '715+',
    content: 'Breeding tutorials, farm updates, and care guides in Malayalam',
  },
  instagram: {
    followers: '28.7K+',
    posts: '1,559+',
    handle: '@midhula_farm_hut',
  },
  founderInstagram: {
    followers: '2.8K+',
    handle: '@t_a_l_l___b_u_d_d_y',
  },
} as const
