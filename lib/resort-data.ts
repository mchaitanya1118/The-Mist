export interface StayItem {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  rateNote: string;
  image: string;
  heroImage: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  iconKey: 'tea' | 'dining' | 'spa' | 'trails';
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export const RESORT_PHONES = {
  primary: '916235655005',
  primaryDisplay: '+91 62356 55005',
  secondary: '916235955005',
  secondaryDisplay: '+91 62359 55005',
};

export const RESORT_DESTINATIONS = [
  'Munnar',
  'Wayanad',
  'Ooty',
  'Kodaikanal',
  'Alappey',
  'Kovalam',
  'Varkala',
  'Poovar',
  'Athirapally',
  'Kasaragod',
];

export const STAYS: StayItem[] = [
  {
    id: 'eagle-eye-nest',
    name: 'Eagle Eye Nest',
    subtitle: 'Balinese-inspired nest · Breakfast included.',
    price: '22,000',
    rateNote: 'Couples · Breakfast included',
    image: '/images/stays-nest-villa.jpg',
    heroImage: '/images/stays-nest-villa-cutout.png?v=2',
    highlights: ['Spacious panoramic balcony', 'Balinese-inspired architecture', 'Complimentary breakfast'],
  },
  {
    id: 'luxury-glamps',
    name: 'Luxury Glamps',
    subtitle: 'Jacuzzi & dome glamps · Breakfast included.',
    price: '15,500',
    rateNote: 'Couples · Breakfast included',
    image: '/images/stay-dome-villa.jpg',
    heroImage: '/images/stay-dome-villa.jpg',
    highlights: ['Luxury geodesic & Jacuzzi glamps', 'Tea plantation views', 'Complimentary breakfast'],
  },
  {
    id: 'eagle-eye-nest-pool',
    name: 'Eagle Eye Nest with Pool',
    subtitle: 'Private pool villa · Breakfast included.',
    price: '27,000',
    rateNote: 'Couples · Breakfast included',
    image: '/images/stay-pool-villa.jpg',
    heroImage: '/images/stay-pool-villa.jpg',
    highlights: ['Private infinity plunge pool', 'Sweeping valley views', 'Complimentary breakfast'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'tea-plantation-visits',
    title: 'Tea Plantation Visits',
    description:
      'Wander through lush emerald tea gardens surrounding the retreat, learn traditional leaf-plucking, and take in the crisp highland air.',
    image: '/images/exp-tea-walks.jpg',
    iconKey: 'tea',
  },
  {
    id: 'private-dining',
    title: 'Private Dining',
    description:
      'Enjoy complimentary morning breakfast and intimate candlelit mountain dinners overlooking the misty valleys of Vagamon and Idukki.',
    image: '/images/exp-private-dining.jpg',
    iconKey: 'dining',
  },
  {
    id: 'wellness-activities',
    title: 'In-House Activities',
    description:
      'Unwind with rejuvenating wellness rituals, Jacuzzi relaxation, and curated in-house resort experiences crafted for couples.',
    image: '/images/exp-wellness-spa.jpg',
    iconKey: 'spa',
  },
  {
    id: 'jeep-safaris-trekking',
    title: 'Jeep Safaris & Trekking',
    description:
      'Venture out on thrilling off-road Jeep Safaris and guided mountain trekking trails to scenic hilltops and hidden viewpoints.',
    image: '/images/exp-nature-trails.jpg',
    iconKey: 'trails',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'twilight-aerial',
    src: '/images/gallery-twilight.jpg',
    alt: 'Twilight aerial view of The Mist glamps and Eagle Eye Nest villas in Kerala',
    caption: 'Dusk over the tea terraces',
  },
  {
    id: 'terrace-morning',
    src: '/images/gallery-terrace-woman.jpg',
    alt: 'Spacious balcony overlooking Kerala mountains and tea valleys',
    caption: 'Spacious balconies above the valley',
  },
  {
    id: 'floating-breakfast',
    src: '/images/gallery-floating-breakfast.jpg',
    alt: 'Breakfast in the private pool overlooking misty mountains',
    caption: 'Mornings with breakfast & mist',
  },
  {
    id: 'pavilion-dining',
    src: '/images/gallery-pavilion-dining.jpg',
    alt: 'Open-air thatched mountain pavilion overlooking green hills',
    caption: 'Open-air mountain dining',
  },
  {
    id: 'hero-panorama',
    src: '/images/hero-aerial.jpg',
    alt: 'Aerial panorama of The Mist Mountain Retreat in Vagamon, Idukki, Kerala',
    caption: 'Balinese-inspired stays in Kerala',
  },
  {
    id: 'infinity-retreat',
    src: '/images/pool-infinity-view.jpg',
    alt: 'Private pool overlooking misty Kerala hills',
    caption: 'Eagle Eye Nest with Pool',
  },
];
