export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  capabilities: string[];
  image: string;
  accent: string;
  published: boolean;
  order: number;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'srv-01',
    number: '01',
    title: 'WEDDING PLANNING',
    slug: 'wedding-planning',
    shortDescription:
      'A ceremony of restraint and beauty, designed around the people and moments that matter.',
    description:
      'We design and produce immersive weddings that honor architectural beauty, intimate personal narrative, and flawless hospitality. From remote destination estates to historic cathedral ceremonies, we coordinate every touchpoint with calm elegance.',
    capabilities: [
      'Full planning',
      'Destination weddings',
      'Ceremony design',
      'Reception design',
      'Vendor coordination',
      'Guest experience',
      'Hospitality',
      'Logistics',
    ],
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
    accent: '#B69A72',
    published: true,
    order: 1,
  },
  {
    id: 'srv-02',
    number: '02',
    title: 'CORPORATE EVENTS',
    slug: 'corporate-events',
    shortDescription:
      'Sharp, precise and effective experiences designed to bring people together and leave a lasting impression.',
    description:
      'High-stakes corporate gatherings require uncompromising technical precision and spatial impact. We build keynote environments, international executive summits, and product launches that command authority and elevate brand prestige.',
    capabilities: [
      'Conferences',
      'Executive summits',
      'Product launches',
      'Brand experiences',
      'Corporate hospitality',
      'AV / technical production',
      'Stage management',
      'Guest flow',
      'Venue sourcing',
    ],
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1400&auto=format&fit=crop',
    accent: '#B69A72',
    published: true,
    order: 2,
  },
  {
    id: 'srv-03',
    number: '03',
    title: 'PRIVATE PARTIES',
    slug: 'private-parties',
    shortDescription:
      'Intimate affairs with a distinct character, carefully shaped around your vision and your guests.',
    description:
      'From secluded private island anniversaries to multi-tier villa celebrations and bespoke dinners, we craft environments that feel effortless, warm, and profoundly personal.',
    capabilities: [
      'Private dinners',
      'Milestone celebrations',
      'Destination gatherings',
      'Entertainment',
      'Styling',
      'Hospitality',
      'Guest experience',
      'Bespoke environments',
    ],
    image:
      'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1400&auto=format&fit=crop',
    accent: '#B69A72',
    published: true,
    order: 3,
  },
  {
    id: 'srv-04',
    number: '04',
    title: 'CONCERTS & ARTIST MANAGEMENT',
    slug: 'concerts-artist-management',
    shortDescription:
      'Sound, light and talent handled with authority, from first cue to final applause.',
    description:
      'We provide complete technical direction, artist rider fulfillment, and live show production for world-renowned talent, private acoustic performances, and large-scale festival productions.',
    capabilities: [
      'Live production',
      'Artist coordination',
      'Stage management',
      'Technical direction',
      'Lighting',
      'Sound',
      'Backstage management',
      'Show calling',
      'Production logistics',
    ],
    image:
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1400&auto=format&fit=crop',
    accent: '#B69A72',
    published: true,
    order: 4,
  },
];
