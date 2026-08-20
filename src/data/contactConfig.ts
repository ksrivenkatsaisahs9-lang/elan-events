/**
 * Centralized Contact Configuration for ELAN EVENTS
 * Single source of truth for contact details, capabilities, and form options.
 */

export const CONTACT_CONFIG = {
  brandName: 'ELAN EVENTS',
  shortName: 'ÉLAN',
  email: 'inquiries@elanevents.com',
  phone: '+44 (0) 20 7946 0912',
  studio: {
    name: 'MAYFAIR STUDIO',
    address: '15 Berkeley Square, Mayfair, London W1J 6EB',
  },
  globalProduction: {
    badge: 'GLOBAL EVENT PRODUCTION',
    capabilityTitle: 'PRODUCTIONS ACROSS DESTINATIONS',
    destinations: 'UK, Switzerland, France, Italy & Japan',
    statement: 'Available for celebrations, productions and destination events worldwide.',
    disciplines: 'Private celebrations · Corporate productions · Destination events',
    categoryBar: 'WEDDINGS · CORPORATE · PRIVATE · LIVE',
  },
  established: 'EST. 2012',
  responseTime: 'Response within 24 hours',
};

export interface FormSelectOption {
  value: string;
  label: string;
}

export const EVENT_TYPE_OPTIONS: FormSelectOption[] = [
  { value: 'Wedding', label: 'Wedding' },
  { value: 'Corporate Summit / Keynote', label: 'Corporate Summit / Keynote' },
  { value: 'Private Estate Party', label: 'Private Estate Party' },
  { value: 'Concert / Live Experience', label: 'Concert / Live Experience' },
  { value: 'Destination Celebration', label: 'Destination Celebration' },
  { value: 'Bespoke Production', label: 'Bespoke Production' },
  { value: 'Other', label: 'Other' },
];

export const BUDGET_RANGE_OPTIONS: FormSelectOption[] = [
  { value: 'Prefer not to say', label: 'Prefer not to say' },
  { value: '$50,000 – $100,000', label: '$50,000 – $100,000' },
  { value: '$100,000 – $250,000', label: '$100,000 – $250,000' },
  { value: '$250,000 – $500,000', label: '$250,000 – $500,000' },
  { value: '$500,000+', label: '$500,000+ (Monumental Production)' },
];
