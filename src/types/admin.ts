/**
 * ELAN EVENTS — CMS / Admin Data Architecture & Models
 */

export type UserRole = 'superadmin' | 'admin' | 'editor';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  passwordHash?: string; // Excluded from client responses
  role: UserRole;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
  active: boolean;
}

export interface AdminSession {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
  expiresAt: number;
}

export interface AdminService {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  iconName: string;
  features: string[];
  order: number;
  published: boolean;
  updatedAt: string;
}

export interface AdminEvent {
  id: string;
  number: string;
  title: string;
  slug: string;
  location: string;
  country: string;
  type: string;
  year: string;
  shortDescription: string;
  positioningStatement: string;
  heroImage: string;
  featured: boolean;
  order: number;
  published: boolean;
  guestCount?: string;
  scopeTags?: string[];
  updatedAt: string;
}

export interface AdminGalleryImage {
  id: string;
  number: string;
  title: string;
  slug: string;
  image: string;
  category: string;
  eventSlug?: string;
  eventTitle?: string;
  caption: string;
  alt: string;
  featured: boolean;
  aspectRatio: 'landscape' | 'portrait' | 'wide' | 'square';
  order: number;
  published: boolean;
  updatedAt: string;
}

export interface AdminReview {
  id: string;
  number: string;
  quote: string;
  shortQuote?: string;
  clientName: string;
  clientRole?: string;
  eventType: string;
  category: string;
  location: string;
  country: string;
  year: string;
  eventSlug?: string;
  eventTitle?: string;
  image?: string;
  featured: boolean;
  order: number;
  published: boolean;
  updatedAt: string;
}

export interface AdminFAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
  order: number;
  published: boolean;
  updatedAt: string;
}

export type InquiryStatus = 'NEW' | 'IN_REVIEW' | 'CONTACTED' | 'ARCHIVED';

export interface AdminInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  eventType: string;
  eventDate?: string;
  location?: string;
  guestCount?: string;
  budgetRange?: string;
  message: string;
  referralSource?: string;
  status: InquiryStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminMediaAsset {
  id: string;
  title: string;
  filename: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  dimensions?: {
    width: number;
    height: number;
  };
  altText?: string;
  caption?: string;
  createdAt: string;
}

export interface AdminSiteSettings {
  brandName: string;
  shortName: string;
  tagline: string;
  description: string;
  contactEmail: string;
  contactPhone: string;
  studioName: string;
  studioAddress: string;
  globalDestinations: string;
  responseTime: string;
  establishedYear: string;
  updatedAt: string;
}

export interface AdminNavigationItem {
  id: string;
  label: string;
  href: string;
  order: number;
  isExternal: boolean;
  enabled: boolean;
}
