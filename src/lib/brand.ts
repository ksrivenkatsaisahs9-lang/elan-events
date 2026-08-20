/**
 * Centralized Brand Configuration
 * Allows easy modification of brand name, taglines, contact info, and social links.
 */

export const BRAND_CONFIG = {
  name: 'ELAN EVENTS',
  shortName: 'ÉLAN',
  tagline: 'Bespoke Luxury Events & Architectural Productions',
  description: 'Creating extraordinary celebrations, experiences and productions worth remembering.',
  contact: {
    email: 'inquiries@elanevents.com',
    phone: '+44 (0) 20 7946 0912',
    location: 'London • Zurich • Tokyo',
    address: '15 Berkeley Square, Mayfair, London W1J 6EB',
  },
  socials: [
    { name: 'Instagram', url: 'https://instagram.com', icon: 'Instagram' },
    { name: 'Facebook', url: 'https://facebook.com', icon: 'Facebook' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin' },
    { name: 'YouTube', url: 'https://youtube.com', icon: 'Youtube' },
  ],
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Events', href: '/events' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'Contact', href: '/contact' },
  ],
  footerServices: [
    { label: 'Wedding Planning', href: '/services#weddings' },
    { label: 'Corporate Events', href: '/services#corporate' },
    { label: 'Private Parties', href: '/services#private' },
    { label: 'Concerts & Artist Management', href: '/services#concerts' },
  ],
};
