export type EventCategory =
  | 'ALL'
  | 'CORPORATE'
  | 'PRIVATE'
  | 'WEDDING'
  | 'CULTURAL'
  | 'LIVE'
  | 'BRAND';

export type EventType =
  | 'Corporate'
  | 'Private'
  | 'Wedding'
  | 'Cultural'
  | 'Live'
  | 'Brand';

export interface EventGalleryImage {
  url: string;
  alt: string;
  caption?: string;
  tag?: string;
}

export interface EventHighlight {
  number: string;
  title: string;
  desc: string;
}

export interface EditorialMoment {
  label: string;
  heading: string;
  text: string;
}

export interface EventItem {
  id: string;
  number: string;
  title: string;
  slug: string;
  location: string;
  country: string;
  type: EventType;
  year: string;
  shortDescription: string;
  positioningStatement: string;
  heroImage: string;
  heroAtmosphericImage?: string;
  featured: boolean;
  order: number;
  published: boolean;
  guestCount?: string;
  scopeTags?: string[];

  // Extended editorial production story fields:
  overviewHeading: string;
  overviewParagraphs: string[];
  productionScope: string[];
  highlights: EventHighlight[];
  gallery: EventGalleryImage[];
  editorialMoments: EditorialMoment[];
  outcome: {
    statement: string;
    description: string;
  };
}

export const EVENT_CATEGORIES: EventCategory[] = [
  'ALL',
  'CORPORATE',
  'PRIVATE',
  'WEDDING',
  'CULTURAL',
  'LIVE',
  'BRAND',
];

export const EVENTS_DATA: EventItem[] = [
  {
    id: 'evt-01',
    number: '01',
    title: 'The Zurich Summit',
    slug: 'zurich-summit',
    location: 'Zurich',
    country: 'Switzerland',
    type: 'Corporate',
    year: '2026',
    shortDescription:
      'An intimate executive gathering shaped around arrival, atmosphere, and precision — from private dining through the final evening programme.',
    positioningStatement:
      'A private executive gathering shaped around precision, atmosphere, and effortless movement.',
    heroImage:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1600&auto=format&fit=crop',
    heroAtmosphericImage:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1600&auto=format&fit=crop',
    featured: true,
    order: 1,
    published: true,
    guestCount: '250 Delegates',
    scopeTags: ['Executive Summit', 'Broadcast Staging', 'Diplomatic Protocol'],
    overviewHeading: 'Designed around precision, privacy, and presence.',
    overviewParagraphs: [
      'The Zurich Summit brought together a select group of international executives for a private multi-day gathering in the city. ELAN shaped the experience from arrival through the final evening programme, balancing strict security and technical staging with an atmosphere that remained calm and effortless for every delegate.',
      'From spatial floorplans and audience choreography to Michelin-calibrated private dining and keynote live direction, every element was engineered as one continuous narrative.',
      'The custom temporary glass auditorium provided sweeping views over Lake Zurich while maintaining acoustic isolation and high-security compliance for sensitive corporate addresses.',
    ],
    productionScope: [
      '01 — Executive Concept & Creative Direction',
      '02 — Spatial Architecture & Temporary Staging',
      '03 — Broadcast-Grade AV & Stage Management',
      '04 — High-Security Diplomatic Protocol',
      '05 — Michelin-Starred Culinary Direction',
      '06 — Turnkey Concierge & Private Jet Logistics',
    ],
    highlights: [
      {
        number: '01',
        title: 'Multi-Location Delegate Flow',
        desc: 'Frictionless transit choreography between airport arrivals, private hotels, and the main forum.',
      },
      {
        number: '02',
        title: 'Broadcast Keynote Architecture',
        desc: 'Custom curved LED backdrops and directional audio ensuring zero echo in a glass pavilion.',
      },
      {
        number: '03',
        title: 'Curated Private Dining',
        desc: 'Synchronized five-course service across three separate dining salons with discreet timing.',
      },
      {
        number: '04',
        title: 'Show Calling & Timekeeping',
        desc: 'Precision cueing across nine keynote segments, global live-streams, and simultaneous translation.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1600&auto=format&fit=crop',
        alt: 'Lake Zurich arrival architecture and private reception pavilion',
        caption: 'Lakefront arrival pavilion with custom architectural canopy',
        tag: 'ARRIVAL & ARCHITECTURE',
      },
      {
        url: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1200&auto=format&fit=crop',
        alt: 'High-precision technical stage management and broadcast lighting',
        caption: 'Calibrated acoustic lighting grid engineered for broadcast fidelity',
        tag: 'PRODUCTION DETAIL',
      },
      {
        url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1200&auto=format&fit=crop',
        alt: 'Private dining salon with bespoke floral and ambient light design',
        caption: 'Bespoke executive dinner setting designed for intimate discourse',
        tag: 'ATMOSPHERE & DINING',
      },
      {
        url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1600&auto=format&fit=crop',
        alt: 'Main auditorium keynote during the plenary address',
        caption: 'Main assembly hall during the closing keynote session',
        tag: 'PLENARY SESSION',
      },
    ],
    editorialMoments: [
      {
        label: 'THE ARRIVAL',
        heading: 'A considered transition into the forum.',
        text: 'A calibrated private arrival sequence introduced delegates to the lakeside pavilion with zero congestion, discreet security, and clear spatial clarity.',
      },
      {
        label: 'AFTER DARK',
        heading: 'Transitioning from plenary dialogue to private dining.',
        text: 'As dusk settled over the lake, spatial illumination shifted dynamically to warm candlelight across three distinct dining salons.',
      },
    ],
    outcome: {
      statement:
        'A production designed to feel completely effortless — because every detail had already been considered.',
      description:
        'The Zurich Summit set a new benchmark for confidential corporate gatherings, delivering flawless technical rigor while preserving an atmosphere of understated Swiss elegance.',
    },
  },
  {
    id: 'evt-02',
    number: '02',
    title: 'The Luminary Gala',
    slug: 'the-luminary-gala',
    location: 'Geneva',
    country: 'Switzerland',
    type: 'Cultural',
    year: '2025',
    shortDescription:
      'An evening of art and philanthropy featuring custom kinetic ceiling installations, spatial acoustic calibration, and white-glove protocol.',
    positioningStatement:
      'A nocturnal banquet where kinetic light, high culture, and philanthropy merged into a singular sensory narrative.',
    heroImage:
      'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1600&auto=format&fit=crop',
    featured: false,
    order: 2,
    published: true,
    guestCount: '400 Guests',
    scopeTags: ['Philanthropy Gala', 'Kinetic Lighting', 'Spatial Acoustics'],
    overviewHeading: 'Elevating philanthropic tradition into monumental spatial art.',
    overviewParagraphs: [
      'Held at the historic Grand Théâtre de Genève, The Luminary Gala required a transformative spatial concept capable of hosting international dignitaries and celebrated artists under one unified vision.',
      'ELAN engineered an overhead kinetic chandelier array composed of 400 synchronized light pendulums that subtly shifted position and color temperature in cadence with the live acoustic performances.',
      'From private red-carpet arrivals and diplomatic security clearances to multi-course banqueting, every moment was choreographed with absolute grace.',
    ],
    productionScope: [
      '01 — Scenography & Kinetic Art Direction',
      '02 — Historic Venue Permitting & Heritage Protection',
      '03 — Multi-Tier Acoustic Calibration',
      '04 — VIP Diplomatic Protocol & Concierge',
      '05 — Live Orchestra & Performance Management',
      '06 — Auctioneer Cueing & Live Broadcast',
    ],
    highlights: [
      {
        number: '01',
        title: 'Kinetic Light Canopy',
        desc: 'Overhead chandelier sculpture moving in mathematical harmony with classical musical cues.',
      },
      {
        number: '02',
        title: 'Heritage Scenography',
        desc: 'Non-invasive temporary staging custom-fitted within 19th-century operatic architecture.',
      },
      {
        number: '03',
        title: 'White-Glove Protocol',
        desc: 'Discreet diplomatic coordination for international heads of state and benefactors.',
      },
      {
        number: '04',
        title: 'Sensory Banqueting',
        desc: 'Bespoke table architecture with custom bronze candelabras and tailored scent notes.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1600&auto=format&fit=crop',
        alt: 'Kinetic light canopy illuminating the grand banquet hall',
        caption: 'Synchronized kinetic pendulums bathing the historic hall in warm gold',
        tag: 'SCENOGRAPHY',
      },
      {
        url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop',
        alt: 'Floral table scenography with bespoke bronze candle installations',
        caption: 'Bespoke table florals and architectural candle styling',
        tag: 'TABLE ARCHITECTURE',
      },
      {
        url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop',
        alt: 'Grand reception foyer with champagne service',
        caption: 'Arrival foyer designed for cocktail reception and guest registration',
        tag: 'GUEST ARRIVAL',
      },
      {
        url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1600&auto=format&fit=crop',
        alt: 'Live philharmonic orchestra accompanying the evening auction',
        caption: 'Live orchestral accompaniment during the final auction and gala performance',
        tag: 'LIVE PRODUCTION',
      },
    ],
    editorialMoments: [
      {
        label: 'GUEST WELCOME',
        heading: 'An operatic overture in the grand foyer.',
        text: 'Guests were greeted with vintage champagne under calibrated ambient light before entering the illuminated main theatre hall.',
      },
      {
        label: 'THE LIVE AUCTION',
        heading: 'Acoustics and light uniting for a record milestone.',
        text: 'The kinetic chandelier array descended gently as live symphonic strings accompanied the evening’s climactic philanthropy auction.',
      },
    ],
    outcome: {
      statement:
        'An unforgettable evening that raised record contributions while immersing 400 patrons in pure beauty.',
      description:
        'The Luminary Gala demonstrated how thoughtful spatial engineering can elevate a formal charity gala into a profound cultural milestone.',
    },
  },
  {
    id: 'evt-03',
    number: '03',
    title: 'Symphony at Chantilly',
    slug: 'symphony-at-chantilly',
    location: 'Paris',
    country: 'France',
    type: 'Wedding',
    year: '2025',
    shortDescription:
      'A multi-day heritage wedding celebration with bespoke glass pavilion architecture, a 60-piece orchestra, and midnight illumination over historic waters.',
    positioningStatement:
      'A multi-day royal wedding weekend honoring architectural beauty, intimate personal narrative, and classical romance.',
    heroImage:
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop',
    featured: false,
    order: 3,
    published: true,
    guestCount: '180 Guests',
    scopeTags: ['Heritage Estate', '60-Piece Orchestra', 'Bespoke Pavilion'],
    overviewHeading: 'Harmonizing historic French grandeur with bespoke modern romance.',
    overviewParagraphs: [
      'Set across the storied grounds of Château de Chantilly, this multi-day wedding celebration united 180 guests from six continents. ELAN oversaw every facet of production, from securing rare municipal permits to designing custom temporary glass structures over the formal parterres.',
      'The ceremony unfolded inside a custom botanical cathedral with over 40,000 hand-selected garden roses, accompanied by a 60-piece symphony orchestra positioned within the acoustic alcoves.',
      'As night fell, the château facade served as the backdrop for a choreographic fireworks display reflected across the mirror waters of the grand canal.',
    ],
    productionScope: [
      '01 — Full Multi-Day Wedding Planning & Design',
      '02 — French Monument Permitting & Environmental Security',
      '03 — Custom Glass Marquee & Pavilion Engineering',
      '04 — 60-Piece Symphony Orchestra Coordination',
      '05 — Bespoke Floral Cathedrals & Botanical Architecture',
      '06 — Pyrotechnic Water Display Choreography',
    ],
    highlights: [
      {
        number: '01',
        title: 'Glass Pavilion Construction',
        desc: 'Erection of a climate-controlled transparent pavilion preserving delicate 17th-century lawns.',
      },
      {
        number: '02',
        title: 'Symphonic Live Cueing',
        desc: 'Precision musical direction for processional, ceremony, and banquet interludes.',
      },
      {
        number: '03',
        title: 'Botanical Cathedral',
        desc: 'Over 40,000 living stems sculpted into monumental arches framing the altar.',
      },
      {
        number: '04',
        title: 'Nocturnal Illumination',
        desc: 'Architectural lighting of the entire château facade with custom musical pyrotechnics.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop',
        alt: 'Château de Chantilly illuminated at dusk for the wedding reception',
        caption: 'Château gardens and transparent pavilion at dusk',
        tag: 'HERITAGE ARCHITECTURE',
      },
      {
        url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200&auto=format&fit=crop',
        alt: 'Bespoke floral cathedral ceremony styling',
        caption: 'Ceremony sanctuary adorned with tens of thousands of living stems',
        tag: 'CEREMONY STYLING',
      },
      {
        url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop',
        alt: 'Glass pavilion banquet setup with crystal chandeliers',
        caption: 'Dinner reception within the climate-engineered glass marquee',
        tag: 'BANQUET SCENOGRAPHY',
      },
      {
        url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1600&auto=format&fit=crop',
        alt: 'Fireworks reflecting across the grand canal at midnight',
        caption: 'Midnight fireworks display choreographed to live symphonic score',
        tag: 'MIDNIGHT SPECTACLE',
      },
    ],
    editorialMoments: [
      {
        label: 'THE CEREMONY',
        heading: 'Living architecture framing timeless vows.',
        text: 'Monumental floral arches framed the ceremony space while a 60-piece orchestra provided bespoke arrangements from the garden terrace.',
      },
      {
        label: 'MIDNIGHT REFLECTIONS',
        heading: 'Pyrotechnic choreography across historic waters.',
        text: 'A midnight display reflected across the grand canal, bringing the celebration to a magnificent close under the French sky.',
      },
    ],
    outcome: {
      statement:
        'A milestone celebration that honored historic prestige while feeling effortlessly warm and profoundly intimate.',
      description:
        'The three-day celebration unfolded without a single logistical friction, leaving guests and family with memories of pure poetic wonder.',
    },
  },
  {
    id: 'evt-04',
    number: '04',
    title: 'Tokyo Pavilion Horizon',
    slug: 'tokyo-brand-production',
    location: 'Tokyo',
    country: 'Japan',
    type: 'Brand',
    year: '2025',
    shortDescription:
      'A multi-sensory brand experience with architectural projection mapping, bespoke scent architecture, and seamless attendee choreography.',
    positioningStatement:
      'An architectural brand pavilion exploring the intersection of traditional Japanese spatial philosophy and futuristic digital artistry.',
    heroImage:
      'https://images.unsplash.com/photo-1508997449629-303059a039c0?q=80&w=1600&auto=format&fit=crop',
    featured: false,
    order: 4,
    published: true,
    guestCount: '600 Attendees',
    scopeTags: ['Brand Experience', 'Projection Mapping', 'Sensory Design'],
    overviewHeading: 'Blending traditional Ma philosophy with immersive digital architecture.',
    overviewParagraphs: [
      'Constructed in Tokyo’s Roppongi district for a premier global luxury house, Tokyo Pavilion Horizon transformed an open plaza into a 1,200 m² multi-chamber spatial journey.',
      'ELAN directed the entire temporary build, integrating traditional cedar joinery with ultra-high-resolution 360-degree projection surfaces, custom ambient scents, and spatial audio tuned to natural water frequencies.',
      'Over 600 VIP clients and international media moved through four conceptual chambers, experiencing a calibrated transition from contemplative stillness to cutting-edge technological reveal.',
    ],
    productionScope: [
      '01 — Full Spatial & Scenic Construction',
      '02 — 360° Architectural Projection Mapping',
      '03 — Sensory Scent & Atmospheric Sound Scenography',
      '04 — International Press & VIP Flow Protocol',
      '05 — Tokyo Municipal Safety & Seismic Engineering',
      '06 — Interactive Product Reveal Staging',
    ],
    highlights: [
      {
        number: '01',
        title: '360° Projection Chambers',
        desc: 'Seamless digital environments wrapping attendees in dynamic organic landscapes.',
      },
      {
        number: '02',
        title: 'Artisanal Cedar Staging',
        desc: 'In-house timber fabrication honoring traditional Japanese carpentry joints without nails.',
      },
      {
        number: '03',
        title: 'Atmospheric Scent Design',
        desc: 'Subtle micro-diffused fragrance notes evolving across each dedicated room transition.',
      },
      {
        number: '04',
        title: 'VIP Flow Choreography',
        desc: 'Staggered private group journeys ensuring intimacy and zero queueing.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1508997449629-303059a039c0?q=80&w=1600&auto=format&fit=crop',
        alt: 'Exterior architectural pavilion illuminated in Tokyo evening light',
        caption: 'The temporary pavilion facade glowing against the Tokyo skyline',
        tag: 'PAVILION ARCHITECTURE',
      },
      {
        url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop',
        alt: 'Immersive projection mapping chamber',
        caption: 'High-definition 360-degree projection environment',
        tag: 'DIGITAL SCENOGRAPHY',
      },
      {
        url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
        alt: 'Keynote reveal stage and product showcase',
        caption: 'Main reveal stage featuring precision spotlighting and minimalist podium',
        tag: 'REVEAL STAGE',
      },
      {
        url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1600&auto=format&fit=crop',
        alt: 'Intimate VIP lounge with bespoke Japanese tea ceremony',
        caption: 'VIP hospitality lounge offering curated culinary and tea experiences',
        tag: 'HOSPITALITY LOUNGE',
      },
    ],
    editorialMoments: [
      {
        label: 'SENSORY PASSAGE',
        heading: 'Stillness and hinoki scent before the reveal.',
        text: 'Attendees stepped from bustling Tokyo into a cedar-lined corridor scented with hinoki cypress and damp moss.',
      },
      {
        label: 'THE REVEAL',
        heading: '360-degree digital horizons wrapping the room.',
        text: 'Ultra-high-definition projection mapping transformed the minimalist hall into a living canvas of seasonal transitions.',
      },
    ],
    outcome: {
      statement:
        'A transcendent brand world that generated international acclaim and redefined temporary architectural design in Tokyo.',
      description:
        'The experience established an emotionally resonant connection between the brand and its most discerning global audience.',
    },
  },
  {
    id: 'evt-05',
    number: '05',
    title: 'Villa Ephrussi Celebration',
    slug: 'paris-private-celebration',
    location: 'French Riviera',
    country: 'France',
    type: 'Private',
    year: '2025',
    shortDescription:
      'A discreet 3-day anniversary estate celebration overlooking the Mediterranean with world-class gastronomic curation and ambient lighting design.',
    positioningStatement:
      'An intimate Riviera anniversary weekend shaped around secluded Mediterranean luxury, Michelin gastronomy, and absolute discretion.',
    heroImage:
      'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1600&auto=format&fit=crop',
    featured: false,
    order: 5,
    published: true,
    guestCount: '80 Guests',
    scopeTags: ['Private Villa', 'Culinary Curation', 'Discreet Protocol'],
    overviewHeading: 'An intimate Mediterranean sanctuary designed with effortless grace.',
    overviewParagraphs: [
      'Perched on the cliffs of Saint-Jean-Cap-Ferrat, this private milestone celebration gathered 80 close family and friends for a three-day celebration. ELAN provided complete private estate management, guest concierge, and bespoke atmospheric transformations across each evening.',
      'The opening night featured a candlelit terrace dinner overlooking the sea with acoustic jazz, followed by a yacht excursion to secluded coves, and concluding with a black-tie gala banquet in the French Gardens.',
      'Every interaction was calibrated to feel personal, serene, and free of visible machinery.',
    ],
    productionScope: [
      '01 — Full Estate Buyout & Production Management',
      '02 — Private Superyacht Logistics & Sea Charters',
      '03 — Michelin-Star Guest Chef Curation',
      '04 — Architectural Landscape & Garden Illumination',
      '05 — Custom Acoustic Sound Design for Open-Air Dinners',
      '06 — Comprehensive Privacy & NDA Protocols',
    ],
    highlights: [
      {
        number: '01',
        title: 'Secluded Estate Transformation',
        desc: 'Discreet staging and lighting integrating seamlessly into historic botanical gardens.',
      },
      {
        number: '02',
        title: 'Private Marine Charters',
        desc: 'Flotilla of classic wooden tenders ferrying guests to secluded swimming coves.',
      },
      {
        number: '03',
        title: 'Three-Star Gastronomy',
        desc: 'Custom tasting menus designed by celebrated guest chefs paired with rare vintages.',
      },
      {
        number: '04',
        title: 'Atmospheric Sunset Lighting',
        desc: 'Warm candle and ambient lantern illumination responding dynamically to coastal dusk.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1600&auto=format&fit=crop',
        alt: 'Villa Ephrussi gardens overlooking the Mediterranean Sea at sunset',
        caption: 'Terrace banquet setting overlooking the Mediterranean coastline',
        tag: 'RIVIERA SETTING',
      },
      {
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
        alt: 'Candlelit dinner tables in the French garden',
        caption: 'Intimate dinner tables framed by olive trees and cypress groves',
        tag: 'GARDEN DINING',
      },
      {
        url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop',
        alt: 'Ambient lighting and musical setup by the fountain pools',
        caption: 'Acoustic musical staging beside the illuminated fountain pools',
        tag: 'EVENING ATMOSPHERE',
      },
      {
        url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1600&auto=format&fit=crop',
        alt: 'Midnight cocktail lounge on the upper loggia',
        caption: 'Upper loggia cocktail lounge for late-night conversation',
        tag: 'MIDNIGHT LOUNGE',
      },
    ],
    editorialMoments: [
      {
        label: 'COASTAL ARRIVAL',
        heading: 'Private tenders to the secluded estate.',
        text: 'Guests arrived by classic wooden tenders at the estate dock, transitioning to sunset cocktails over the Mediterranean.',
      },
      {
        label: 'THE GALA BANQUET',
        heading: 'Four-course dining under coastal cypress.',
        text: 'A custom menu curated by a Michelin-starred chef was served beneath a canopy of illuminated olive and cypress branches.',
      },
    ],
    outcome: {
      statement:
        'A milestone celebration that captured the timeless spirit of the Riviera while creating deeply personal memories.',
      description:
        'Clients and guests enjoyed complete freedom and tranquility, assured that every logistical detail was managed behind the scenes.',
    },
  },
  {
    id: 'evt-06',
    number: '06',
    title: 'Acoustic Sanctuary Forum',
    slug: 'kyoto-cultural-forum',
    location: 'Kyoto',
    country: 'Japan',
    type: 'Cultural',
    year: '2024',
    shortDescription:
      'An architectural forum situated within historic cedar groves featuring silent spatial engineering, natural acoustic staging, and diplomatic hospitality.',
    positioningStatement:
      'An international cultural symposium embedded in ancient Kyoto forest architecture, exploring harmony, heritage, and modern thought.',
    heroImage:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1600&auto=format&fit=crop',
    featured: false,
    order: 6,
    published: true,
    guestCount: '120 Delegates',
    scopeTags: ['Historic Sanctuary', 'Acoustic Engineering', 'Cultural Protocol'],
    overviewHeading: 'Honoring natural acoustics and contemplative Japanese heritage.',
    overviewParagraphs: [
      'Located in the ancient hills of Arashiyama, the Acoustic Sanctuary Forum welcomed 120 global philosophers, scientists, and philanthropists. The brief required near-zero visual impact on the surrounding natural sanctuary while delivering world-class simultaneous interpretation and acoustic clarity.',
      'ELAN implemented invisible sound transducers and directional audio curtains that contained sound strictly within open-air seating pavilions without echoing into the surrounding bamboo forest.',
      'Every delegate experienced a sensory journey framed by seasonal moss gardens, tatami pavilions, and traditional Kaiseki culinary choreography.',
    ],
    productionScope: [
      '01 — Eco-Conscious Temple Site Production',
      '02 — Directional Acoustic & Invisible AV Engineering',
      '03 — Kyoto Heritage & Religious Protocol Alignment',
      '04 — Simultaneous Multi-Language Broadcast',
      '05 — Shojin-Ryori & Kaiseki Culinary Curation',
      '06 — Quiet Arrival & Zero-Emission Transit Logistics',
    ],
    highlights: [
      {
        number: '01',
        title: 'Directional Sound Curtains',
        desc: 'Audio engineered to remain crystal-clear for seated listeners while silent to the forest.',
      },
      {
        number: '02',
        title: 'Temple Heritage Compliance',
        desc: 'Zero-trace installation respecting centuries-old sacred timber and moss grounds.',
      },
      {
        number: '03',
        title: 'Bespoke Tatami Architecture',
        desc: 'Modular raised platforms built with untreated Hinoki cypress and woven rush mats.',
      },
      {
        number: '04',
        title: 'Meditative Flow',
        desc: 'Pacing choreographed around traditional temple bell intervals and natural daylight shifts.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1600&auto=format&fit=crop',
        alt: 'Kyoto forest temple pavilion and gravel courtyard',
        caption: 'Historic temple grounds framing the central forum discussions',
        tag: 'SACRED ARCHITECTURE',
      },
      {
        url: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1200&auto=format&fit=crop',
        alt: 'Minimalist audio setup and acoustic seating pavilion',
        caption: 'Subtle acoustic seating structures designed with Hinoki timber',
        tag: 'ACOUSTIC ENGINEERING',
      },
      {
        url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
        alt: 'Tea ceremony interlude in the garden pavilion',
        caption: 'Contemplative tea pavilion interlude between plenary symposiums',
        tag: 'CULTURAL PROTOCOL',
      },
      {
        url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1600&auto=format&fit=crop',
        alt: 'Evening Kaiseki dinner illuminated by soft paper lanterns',
        caption: 'Evening dinner illuminated by soft bamboo lanterns and candlelight',
        tag: 'EVENING GATHERING',
      },
    ],
    editorialMoments: [
      {
        label: 'SILENT INGRESS',
        heading: 'A peaceful moss-lined pathway.',
        text: 'Delegates transitioned through ancient cedar groves into open-air pavilions with absolute acoustic silence.',
      },
      {
        label: 'TEA INTERLUDE',
        heading: 'Contemplation between plenary sessions.',
        text: 'Traditional master tea ceremonies provided spaces for unhurried diplomatic discourse.',
      },
    ],
    outcome: {
      statement:
        'A forum praised internationally for proving that high-level global dialogue can occur in complete harmony with sacred nature.',
      description:
        'Delegates departed with a profound sense of clarity and renewed alignment, praising the quiet perfection of the ELAN production.',
    },
  },
  {
    id: 'evt-07',
    number: '07',
    title: 'Arena Nocturne Spectacle',
    slug: 'arena-nocturne-production',
    location: 'London',
    country: 'United Kingdom',
    type: 'Live',
    year: '2024',
    shortDescription:
      'Complete stage rigging, artist coordination, and live broadcast show calling for an international headline concert spectacle.',
    positioningStatement:
      'A high-octane live concert production combining arena-scale lighting rigs, artist rider management, and precision broadcast execution.',
    heroImage:
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1600&auto=format&fit=crop',
    featured: false,
    order: 7,
    published: true,
    guestCount: '8,500 Attendees',
    scopeTags: ['Live Production', 'Artist Riders', 'Broadcast Show Calling'],
    overviewHeading: 'Engineering massive scale with razor-sharp show calling precision.',
    overviewParagraphs: [
      'Staged at London’s iconic Royal Albert Hall and surrounding arena grounds, Arena Nocturne brought together world-class headlining musicians and an 80-piece choir for a charity concert broadcast to over 4 million viewers worldwide.',
      'ELAN directed the full technical production: structural rigging, automated moving lighting truss arrays, high-definition broadcast cueing, and backstage green room logistics for A-list talent.',
      'Every beat, pyrotechnic hit, and camera angle was choreographed to microsecond precision under the direction of our master show caller.',
    ],
    productionScope: [
      '01 — Full Technical Direction & Stage Engineering',
      '02 — Multi-Camera 4K Live Broadcast Cueing',
      '03 — Automated Moving Light Grid & Laser Design',
      '04 — Artist Hospitality, Riders & Green Room Concierge',
      '05 — London Municipal Health & Fire Safety Clearances',
      '06 — Crowd Flow & High-Capacity Security Operations',
    ],
    highlights: [
      {
        number: '01',
        title: 'Structural Rigging Array',
        desc: 'Over 45 tons of lighting and audio gear suspended safely within historic domed architecture.',
      },
      {
        number: '02',
        title: 'Master Show Calling',
        desc: 'Flawless execution of 180 individual technical cues across live music, pyrotechnics, and broadcast.',
      },
      {
        number: '03',
        title: 'Artist Rider Concierge',
        desc: 'Bespoke dressing room transformations and private security details for international performers.',
      },
      {
        number: '04',
        title: 'Broadcast Audio Calibration',
        desc: 'Dual mixing feeds providing thunderous arena acoustics and crystal-clear broadcast audio.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1600&auto=format&fit=crop',
        alt: 'Arena Nocturne stage with automated light arrays in full spectacle',
        caption: 'The main arena stage bathed in dynamic beam lighting and pyrotechnics',
        tag: 'STAGE PRODUCTION',
      },
      {
        url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop',
        alt: 'Laser and lighting design during the headline performance',
        caption: 'Precision laser mapping designed specifically for the arena dome',
        tag: 'LIGHTING DESIGN',
      },
      {
        url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
        alt: 'Backstage production control booth and show caller station',
        caption: 'Master production command desk overseeing multi-camera live broadcast',
        tag: 'SHOW CALLING',
      },
      {
        url: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1600&auto=format&fit=crop',
        alt: 'Audience cheering under laser canopy',
        caption: '8,500 attendees during the finale performance under the illumination canopy',
        tag: 'AUDIENCE EXPERIENCE',
      },
    ],
    editorialMoments: [
      {
        label: 'INGRESS & SECURITY',
        heading: '8,500 attendees moving with clockwork precision.',
        text: 'Dedicated protocol lanes ensured seamless entry for VIP patrons and general attendees with zero bottlenecks.',
      },
      {
        label: 'THE FINALE',
        heading: '180 cue points converging in one crescendo.',
        text: 'Automated light rigs lowered into the arena floor as 80 choral voices harmonized with the closing fireworks display.',
      },
    ],
    outcome: {
      statement:
        'A thunderous musical triumph that operated like clockwork from the opening fanfare to the final applause.',
      description:
        'Broadcasters and artist management praised ELAN for flawless timekeeping and unparalleled backstage hospitality.',
    },
  },
  {
    id: 'evt-08',
    number: '08',
    title: 'Solstice Estate Reception',
    slug: 'solstice-estate-wedding',
    location: 'Lake Como',
    country: 'Italy',
    type: 'Wedding',
    year: '2024',
    shortDescription:
      'An immersive lakeside wedding weekend designed with monumental floral scenography, private vessel transit, and open-air ballroom staging.',
    positioningStatement:
      'A romantic lakeside masterpiece weaving neoclassical Italian villa heritage with contemporary floral and culinary excellence.',
    heroImage:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1600&auto=format&fit=crop',
    featured: false,
    order: 8,
    published: true,
    guestCount: '150 Guests',
    scopeTags: ['Lakeside Villa', 'Floral Scenography', 'Charter Logistics'],
    overviewHeading: 'Transforming a legendary Lake Como estate into a botanical dream.',
    overviewParagraphs: [
      'Villa Balbiano provided the breathtaking canvas for this three-day wedding celebration. ELAN coordinated everything from private water-taxi fleets to erecting a custom floating dock and an open-air glass ballroom over the villa lawns.',
      'The design language celebrated the Italian Solstice: cascading wisteria, lemon groves, and over 60,000 seasonal blooms curated by our floral architects to blend naturally into the lake backdrop.',
      'Guests were treated to an operatic serenade from classic Riva boats followed by an Italian banquet under a canopy of thousands of twinkling fairy lights.',
    ],
    productionScope: [
      '01 — Full Destination Wedding Planning & Design',
      '02 — Lake Como Navigation & Private Marine Transfers',
      '03 — Floating Staging & Lawn Protection Engineering',
      '04 — Monumental Floral Architecture & Botanical Styling',
      '05 — Italian Michelin-Starred Banqueting',
      '06 — Live Opera Performance & Acoustic Direction',
    ],
    highlights: [
      {
        number: '01',
        title: 'Water Taxi Fleet Logistics',
        desc: 'Coordinated transport of 150 international guests across 12 private wooden Riva vessels.',
      },
      {
        number: '02',
        title: 'Botanical Wisteria Canopy',
        desc: 'Handcrafted floral roof over the outdoor banquet shielding guests from summer sun.',
      },
      {
        number: '03',
        title: 'Operatic Serenade',
        desc: 'Surprise live opera performance delivered from vintage boats during cocktail hour.',
      },
      {
        number: '04',
        title: 'Illuminated Floating Stage',
        desc: 'Custom glass platform built over the lake for first dance and live musical finale.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1600&auto=format&fit=crop',
        alt: 'Villa Balbiano gardens overlooking Lake Como waters',
        caption: 'Villa lawns and lakefront terrace ready for the solstice reception',
        tag: 'LAKESIDE VILLA',
      },
      {
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
        alt: 'Open air ballroom dinner under thousands of fairy lights',
        caption: 'Open-air banquet setting bathed in evening light and crystal chandeliers',
        tag: 'BANQUET SCENOGRAPHY',
      },
      {
        url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop',
        alt: 'Cascading floral arrangements on the grand stone staircases',
        caption: 'Monumental floral cascades adorning historic 16th-century stone staircases',
        tag: 'FLORAL ARCHITECTURE',
      },
      {
        url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1600&auto=format&fit=crop',
        alt: 'Midnight fireworks display over Lake Como',
        caption: 'Midnight fireworks lighting up the Alpine mountains across Lake Como',
        tag: 'LAKEFRONT ILLUMINATION',
      },
    ],
    editorialMoments: [
      {
        label: 'RIVA ARRIVAL',
        heading: 'Arrival across the Alpine waters.',
        text: 'Guests crossed Lake Como in vintage mahogany tenders, arriving at the private dock to live acoustic violin serenades.',
      },
      {
        label: 'THE FAIRY LIGHT CANOPY',
        heading: 'An open-air ballroom under the stars.',
        text: 'A floating stage built over the water hosted the banquet beneath thousands of delicate suspended filaments.',
      },
    ],
    outcome: {
      statement:
        'A celebration of romantic beauty and Italian heritage that will be cherished by the family for generations.',
      description:
        'The celebration flowed with effortless grace, leaving guests enchanted by Lake Como’s timeless magic.',
    },
  },
];
