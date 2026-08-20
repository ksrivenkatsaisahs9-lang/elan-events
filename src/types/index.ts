/**
 * TypeScript Data Architecture for Premium Event Management Agency
 */

export interface Event {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  client: string;
  category: 'Galas & Banquets' | 'Corporate Summits' | 'Luxury Weddings' | 'Cultural Festivals' | 'Brand Activations' | 'Private Affairs';
  location: {
    city: string;
    country: string;
    venue?: string;
  };
  date: string;
  year: number;
  coverImage: string;
  galleryImages: string[];
  description: string;
  challenge?: string;
  solution?: string;
  attendeesCount?: number;
  featured: boolean;
  tags: string[];
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  iconName: string;
  features: string[];
  processSteps: {
    stepNumber: string;
    title: string;
    description: string;
  }[];
  heroImage?: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  eventTitle: string;
  category: string;
  imageUrl: string;
  aspectRatio: 'landscape' | 'portrait' | 'square' | 'hero';
  caption?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  companyOrEvent: string;
  quote: string;
  avatarUrl?: string;
  rating?: number;
  featured: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Services' | 'Booking' | 'Pricing' | 'Logistics';
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  eventType: string;
  estimatedDate?: string;
  estimatedGuestCount?: string;
  budgetRange?: string;
  message: string;
  createdAt: string;
  status: 'New' | 'In Contact' | 'Proposal Sent' | 'Confirmed' | 'Archived';
}

export interface Booking {
  id: string;
  enquiryId?: string;
  clientName: string;
  clientEmail: string;
  eventTitle: string;
  eventType: string;
  eventDate: string;
  venueLocation: string;
  guestCount: number;
  status: 'Pending' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled';
  totalBudgetUSD?: number;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'organizer' | 'client';
  avatarUrl?: string;
  createdAt: string;
}
