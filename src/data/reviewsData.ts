export type ReviewCategory = 'ALL' | 'WEDDINGS' | 'CORPORATE' | 'PRIVATE' | 'LIVE';

export interface ReviewItem {
  id: string;
  number: string;
  quote: string;
  shortQuote?: string;
  clientName: string;
  clientRole?: string;
  eventType: string;
  category: 'WEDDINGS' | 'CORPORATE' | 'PRIVATE' | 'LIVE';
  location: string;
  country: string;
  year: string;
  eventSlug?: string;
  eventTitle?: string;
  image?: string;
  featured: boolean;
  order: number;
  published: boolean;
}

export const REVIEW_CATEGORIES: ReviewCategory[] = [
  'ALL',
  'WEDDINGS',
  'CORPORATE',
  'PRIVATE',
  'LIVE',
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-01',
    number: '01',
    quote:
      'The most remarkable part was how effortless everything felt. Every detail had already been considered before we ever had to think about it. The atmosphere was intimate, monumental, and completely serene.',
    shortQuote: 'Every detail was considered before we ever had to think about it.',
    clientName: 'Private Family Office',
    clientRole: 'Estate Principal',
    eventType: 'Private Celebration',
    category: 'PRIVATE',
    location: 'Saint-Jean-Cap-Ferrat',
    country: 'France',
    year: '2025',
    eventSlug: 'paris-private-celebration',
    eventTitle: 'Villa Ephrussi Celebration',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    order: 1,
    published: true,
  },
  {
    id: 'rev-02',
    number: '02',
    quote:
      'The production was precise without ever feeling over-produced. For a global symposium hosting fifty sovereign delegations, ELAN delivered total security, immaculate broadcast clarity, and a deeply cultured tone.',
    shortQuote: 'The production was precise without ever feeling over-produced.',
    clientName: 'Global Economic Secretariat',
    clientRole: 'Head of Delegations',
    eventType: 'Intergovernmental Summit',
    category: 'CORPORATE',
    location: 'Zurich',
    country: 'Switzerland',
    year: '2026',
    eventSlug: 'zurich-summit',
    eventTitle: 'The Zurich Summit',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
    featured: false,
    order: 2,
    published: true,
  },
  {
    id: 'rev-03',
    number: '03',
    quote:
      'Walking into Chantilly that evening felt like stepping into an enchanted dream. The living floral cathedral, the acoustic balance of the orchestra, and the midnight canal reflection left our guests speechless.',
    shortQuote: 'Walking into Chantilly felt like stepping into an enchanted dream.',
    clientName: 'The Al-Mansoor Family',
    clientRole: 'Wedding Hosts',
    eventType: 'Estate Wedding Celebration',
    category: 'WEDDINGS',
    location: 'Chantilly',
    country: 'France',
    year: '2025',
    eventSlug: 'symphony-at-chantilly',
    eventTitle: 'Symphony at Chantilly',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200&auto=format&fit=crop',
    featured: false,
    order: 3,
    published: true,
  },
  {
    id: 'rev-04',
    number: '04',
    quote:
      'Managing eight thousand attendees with automated kinetic lighting and high-power laser scenography requires absolute rigor. ELAN executed the entire run-of-show to the second without a single friction point.',
    shortQuote: 'ELAN executed the entire run-of-show to the second.',
    clientName: 'Nocturne Live Arts Foundation',
    clientRole: 'Executive Producer',
    eventType: 'Live Arena Spectacle',
    category: 'LIVE',
    location: 'Berlin',
    country: 'Germany',
    year: '2025',
    eventSlug: 'arena-nocturne-production',
    eventTitle: 'Arena Nocturne Spectacle',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop',
    featured: false,
    order: 4,
    published: true,
  },
  {
    id: 'rev-05',
    number: '05',
    quote:
      'In Tokyo, the architectural pavilion ELAN erected looked as if it were a permanent cultural museum. The integration of spatial projection with traditional Japanese hospitality created an unforgettable brand horizon.',
    shortQuote: 'A temporary pavilion that felt like a permanent cultural museum.',
    clientName: 'Maison de Haute Horlogerie',
    clientRole: 'Global Brand Director',
    eventType: 'Brand Horizon Pavilion',
    category: 'CORPORATE',
    location: 'Tokyo',
    country: 'Japan',
    year: '2025',
    eventSlug: 'tokyo-brand-production',
    eventTitle: 'Tokyo Pavilion Horizon',
    image: 'https://images.unsplash.com/photo-1508997449629-303059a039c0?q=80&w=1200&auto=format&fit=crop',
    featured: false,
    order: 5,
    published: true,
  },
  {
    id: 'rev-06',
    number: '06',
    quote:
      'The three-day celebration on Lake Como was poetry in motion. From the vintage water-taxi flotilla to the open-air dinner under thousands of suspended filament lights, everything was handled with grace and calm.',
    shortQuote: 'A three-day gathering that felt like poetry in motion.',
    clientName: 'The Cavalieri & Sterling Family',
    clientRole: 'Private Hosts',
    eventType: 'Lake Como Nuptials',
    category: 'WEDDINGS',
    location: 'Lake Como',
    country: 'Italy',
    year: '2024',
    eventSlug: 'solstice-estate-wedding',
    eventTitle: 'Solstice Estate Reception',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop',
    featured: false,
    order: 6,
    published: true,
  },
  {
    id: 'rev-07',
    number: '07',
    quote:
      'In a sacred Kyoto sanctuary where noise or disruption is forbidden, ELAN staged a philosophical retreat of unmatched sensitivity. The acoustic isolation and warm bamboo lantern design respected the heritage completely.',
    shortQuote: 'Unmatched spatial sensitivity in a historic sanctuary.',
    clientName: 'Kyoto Cultural Endowment',
    clientRole: 'Trustee & Curator',
    eventType: 'Cultural Forum',
    category: 'PRIVATE',
    location: 'Kyoto',
    country: 'Japan',
    year: '2024',
    eventSlug: 'kyoto-cultural-forum',
    eventTitle: 'Acoustic Sanctuary Forum',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop',
    featured: false,
    order: 7,
    published: true,
  },
  {
    id: 'rev-08',
    number: '08',
    quote:
      'ELAN does not merely coordinate logistics; they compose an atmosphere. Working with their team gave us absolute confidence that our guests would encounter nothing short of perfection.',
    shortQuote: 'ELAN does not merely coordinate logistics; they compose an atmosphere.',
    clientName: 'Fondation des Beaux-Arts',
    clientRole: 'Board of Governors',
    eventType: 'Annual Luminary Gala',
    category: 'LIVE',
    location: 'Vienna',
    country: 'Austria',
    year: '2026',
    eventSlug: 'the-luminary-gala',
    eventTitle: 'The Luminary Gala',
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    order: 8,
    published: true,
  },
];

export const MARQUEE_EXCERPTS = [
  '“Effortless from beginning to end.”',
  '“Every detail was considered before we ever had to think about it.”',
  '“The production was precise without ever feeling over-produced.”',
  '“A masterclass in quiet architectural precision.”',
  '“Walking into the space felt like stepping into an enchanted dream.”',
  '“ELAN does not merely coordinate logistics; they compose an atmosphere.”',
];
