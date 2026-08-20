import { Event, Service, GalleryImage, Testimonial, FAQ } from '@/types';

export const MOCK_SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Creative Direction & Concept Design',
    slug: 'creative-direction',
    tagline: 'Translating brand essence and vision into bespoke spatial narratives.',
    description: 'We conceive immersive themes, visual signatures, and sensory atmospheres that transform ordinary venues into extraordinary experiences.',
    iconName: 'Sparkles',
    features: [
      'Spatial layout & stage architecture',
      'Lighting & atmospheric sound design',
      'Bespoke floral & sculptural installations',
      '3D rendering & VR venue walkthroughs',
    ],
    processSteps: [
      { stepNumber: '01', title: 'Discovery & Briefing', description: 'Understanding your objectives, guest profile, and aesthetic vision.' },
      { stepNumber: '02', title: 'Concept Curation', description: 'Developing mood boards, color stories, and spatial concepts.' },
      { stepNumber: '03', title: 'Production Design', description: 'Finalizing technical blueprints and custom fabrication plans.' },
    ],
  },
  {
    id: 's2',
    title: 'Full-Scale Event Production',
    slug: 'event-production',
    tagline: 'Flawless technical execution, staging, and live show direction.',
    description: 'Our master production team handles high-grade AV, staging, broadcast engineering, and live event management with meticulous precision.',
    iconName: 'Layers',
    features: [
      'State-of-the-art concert AV & lighting',
      'Structural engineering & stage build',
      'Live stream & broadcast direction',
      'Technical stage management & cueing',
    ],
    processSteps: [
      { stepNumber: '01', title: 'Technical Specification', description: 'Detailed rider assessment and venue power auditing.' },
      { stepNumber: '02', title: 'Load-In & Build', description: 'Precise timeline execution for set construction and tech run-throughs.' },
      { stepNumber: '03', title: 'Live Direction', description: 'Commanding live show callers and technical stage managers.' },
    ],
  },
  {
    id: 's3',
    title: 'VIP Hospitality & Guest Curation',
    slug: 'vip-hospitality',
    tagline: 'Unrivaled concierge, protocol, and white-glove guest experiences.',
    description: 'We orchestrate seamless guest journeys from private jet arrivals and luxury accommodation to bespoke dining and VIP security protocol.',
    iconName: 'Crown',
    features: [
      'White-glove concierge & travel logistics',
      'Private protocol & diplomatic security',
      'Michelin-curated gastronomy & mixology',
      'Bespoke gifting & personalized invitations',
    ],
    processSteps: [
      { stepNumber: '01', title: 'Guest Mapping', description: 'Curating guest profiles and security protocol preferences.' },
      { stepNumber: '02', title: 'Concierge Coordination', description: 'Managing itineraries, luxury transport, and private check-ins.' },
      { stepNumber: '03', title: 'On-Site Concierge', description: 'Providing dedicated handlers for keynote speakers and VIP guests.' },
    ],
  },
  {
    id: 's4',
    title: 'Destination & High-End Venue Sourcing',
    slug: 'destination-sourcing',
    tagline: 'Access to private estates, heritage palaces, and iconic global venues.',
    description: 'Leveraging global relationships to unlock restricted heritage locations, private islands, and dramatic architectural spaces worldwide.',
    iconName: 'Compass',
    features: [
      'Global location scouting & feasibility',
      'Heritage permit & municipal clearance',
      'Custom temporary structure erection',
      'Environmental impact & safety planning',
    ],
    processSteps: [
      { stepNumber: '01', title: 'Scouting & Shortlisting', description: 'Presenting off-market locations matched to event scale.' },
      { stepNumber: '02', title: 'Permitting & Permissibles', description: 'Navigating local regulations, permits, and historic preservation.' },
      { stepNumber: '03', title: 'Infrastructure Buildout', description: 'Transforming raw spaces into fully equipped event environments.' },
    ],
  },
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    slug: 'the-luminary-gala-zurich',
    title: 'The Luminary Gala',
    subtitle: 'An Evening of Art, Innovation & High Culture',
    client: 'Global Philanthropy Alliance',
    category: 'Galas & Banquets',
    location: {
      city: 'Zurich',
      country: 'Switzerland',
      venue: 'Dolder Grand Glass Pavilion',
    },
    date: 'October 2025',
    year: 2025,
    coverImage: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop',
    ],
    description: 'An elite gathering of global visionaries set against the Swiss Alps, featuring custom kinetic lighting installations and a 5-course menu by Michelin-starred culinary artists.',
    featured: true,
    tags: ['Gala', 'Luxury', 'Kinetic Lighting', 'VIP Concierge'],
  },
  {
    id: 'e2',
    slug: 'apex-global-leadership-summit',
    title: 'Apex Leadership Summit',
    subtitle: 'Pioneering the Next Era of Finance & Technology',
    client: 'Vanguard Ventures',
    category: 'Corporate Summits',
    location: {
      city: 'Tokyo',
      country: 'Japan',
      venue: 'Aman Tokyo & National Art Center',
    },
    date: 'May 2025',
    year: 2025,
    coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1200&auto=format&fit=crop',
    ],
    description: 'A 3-day private summit uniting 250 global leaders with immersive holographic stage architecture and private tea ceremony interludes.',
    featured: true,
    tags: ['Summit', 'Holographic Stage', 'Private Estate'],
  },
  {
    id: 'e3',
    slug: 'chateau-de-chantilly-wedding',
    title: 'Symphony at Chantilly',
    subtitle: 'A Royal Celebration of Heritage & Modernity',
    client: 'Private Family',
    category: 'Luxury Weddings',
    location: {
      city: 'Paris',
      country: 'France',
      venue: 'Château de Chantilly',
    },
    date: 'June 2025',
    year: 2025,
    coverImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop',
    ],
    description: 'A multi-day royal wedding weekend featuring a 60-piece live orchestra, custom glass marquee, and a midnight fireworks display over historic waters.',
    featured: true,
    tags: ['Wedding', 'Château', 'Orchestra', 'Fireworks'],
  },
];

export const MOCK_GALLERY: GalleryImage[] = [
  {
    id: 'g1',
    title: 'Kinetic Light Sculptures',
    eventTitle: 'The Luminary Gala',
    category: 'Lighting',
    imageUrl: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'landscape',
  },
  {
    id: 'g2',
    title: 'Château Glass Marquee',
    eventTitle: 'Symphony at Chantilly',
    category: 'Architecture',
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'portrait',
  },
  {
    id: 'g3',
    title: 'Holographic Stage Keynote',
    eventTitle: 'Apex Leadership Summit',
    category: 'Stage Design',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'landscape',
  },
  {
    id: 'g4',
    title: 'Botanical Floral Canopy',
    eventTitle: 'Private Estate Gala',
    category: 'Florals',
    imageUrl: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'hero',
  },
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Julian Rothschild',
    role: 'Managing Director',
    companyOrEvent: 'Global Philanthropy Alliance',
    quote: 'Executing an event for world leaders requires perfection down to the second. They did not just meet our standards—they redefined what we thought was possible in event architecture.',
    featured: true,
  },
  {
    id: 't2',
    clientName: 'Elena Rostova',
    role: 'Founder & Chairwoman',
    companyOrEvent: 'Vanguard Ventures',
    quote: 'The level of discretion, creative foresight, and technical mastery was extraordinary. The Tokyo summit remains the most talked-about event in our company’s 20-year history.',
    featured: true,
  },
];

export const MOCK_FAQS: FAQ[] = [
  {
    id: 'f1',
    category: 'General',
    question: 'What scale of events does your agency specialize in?',
    answer: 'We specialize in ultra-high-net-worth private celebrations, major corporate summits, international galas, and bespoke brand activations ranging from 50 to 5,000 guests worldwide.',
  },
  {
    id: 'f2',
    category: 'Services',
    question: 'Do you manage destination events outside Europe?',
    answer: 'Yes. We operate globally with active production partners across Europe, Asia, the Middle East, and the Americas, securing permits and technical infrastructure anywhere in the world.',
  },
  {
    id: 'f3',
    category: 'Booking',
    question: 'How far in advance should we engage your agency?',
    answer: 'For major galas and international summits, we recommend 6 to 12 months. However, our rapid response team can execute private high-priority projects within shorter timeframes subject to calendar availability.',
  },
];
