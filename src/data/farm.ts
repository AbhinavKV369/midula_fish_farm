export const FARM_INFO = {
  name: 'Midhula Farm Hut',
  tagline: 'Find Your Need. Feel the Reality. — Ornamental and edible fish for home tanks and aquarium shops, bred right here in Thrissur.',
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
      'We pair healthy parent fish in separate, quiet tanks matched to each variety.',
    detail: 'Breeders are fed a steady mix of live and dry feed so they stay active and ready to spawn.',
  },
  {
    step: '02',
    title: 'Hatching',
    shortTitle: '2. Hatching',
    image: '/images/real-farm/mfh-outdoor-tanks.jpg',
    summary:
      'Eggs are kept in clean water with mild airflow and checked every day.',
    detail: 'Separating them from adult fish keeps the batch safe and gives you healthier fry.',
  },
  {
    step: '03',
    title: 'Fry Development',
    shortTitle: '3. Fry Development',
    image: '/images/real-farm/mfh-fry-school-cichlid.jpg',
    summary:
      'Baby fish start on freshly hatched artemia and grow out in dedicated nursery tubs.',
    detail: 'Regular feeding and partial water changes help them grow fast with strong color.',
  },
  {
    step: '04',
    title: 'Fish Availability',
    shortTitle: '4. Fish Availability',
    image: '/images/real-farm/mfh-platinum-guppy.jpg',
    summary:
      'Once they reach the right size and color, batches are open for farm pickup or courier.',
    detail: 'Message us on WhatsApp for today’s stock, sizes, and retail or wholesale rates.',
  },
] as const

export const AQUATIC_PILLARS = [
  {
    index: '01',
    title: 'Our Fish',
    subtitle: '16 Varieties in Stock',
    description:
      'Guppies, platies, swordtails, angelfish, bettas, cichlids, shrimp, and crayfish — bred for everyday home tanks.',
    image: '/images/real-farm/mfh-guppy-red-foliage.jpg',
    href: '#fish',
    cta: 'Browse varieties',
  },
  {
    index: '02',
    title: 'Baby Fish',
    subtitle: 'Fry & Grow-out',
    description:
      'Home-bred fry raised on live artemia from day one inside clean, separate nursery tanks.',
    image: '/images/real-farm/mfh-fry-school-cichlid.jpg',
    href: '#baby-fish',
    cta: 'See nursery care',
  },
  {
    index: '03',
    title: 'Fish Breeding',
    subtitle: 'How We Do It',
    description:
      'Real Thrissur farm setup covering pairing, hatching, live feeding, and packing for long trips.',
    image: '/images/real-farm/mfh-outdoor-tanks.jpg',
    href: '#breeding',
    cta: 'View the 4 steps',
  },
] as const

export const SHIPPING_INFO = {
  availability: 'All-India Courier Shipping',
  coverage: 'We ship live fish and aquatic plants across Kerala and to cities across India, including Hyderabad and Bangalore.',
  packaging: 'Double-bagged with pure oxygen and insulated packing for safe travel.',
  doaPolicy: 'DOA (Dead on Arrival) cover — send an unboxing video right on delivery if there is any issue.',
  transitNote: 'For live fish, we always suggest express courier to avoid transit delays.',
  tracking: 'Courier tracking number shared right after dispatch',
} as const

export const TESTIMONIALS = [
  {
    id: 'google-maps',
    platform: 'Google Maps',
    rating: 4.7,
    totalReviews: 120,
    highlight: 'Trusted local breeder in Thrissur',
    quote: 'Healthy fish, good packing, and Midhun replies clearly to all care questions.',
  },
  {
    id: 'justdial',
    platform: 'Justdial',
    rating: 5.0,
    totalReviews: 121,
    highlight: '5.0 rating from 121 customers',
    quote: 'Good farm in Thrissur. Reasonable rates and strong variety of guppies and ornamental fish.',
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    rating: 100,
    totalReviews: 6,
    highlight: '100% recommend',
    quote: 'Ordered to Hyderabad — every fish reached active and healthy. Worth buying from Midhula Farm Hut.',
  },
] as const

export const SOCIAL_METRICS = {
  youtube: {
    subscribers: '91.2K+',
    videos: '715+',
    content: 'Breeding tips, farm tours, and real fish care videos in Malayalam',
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
