export type MenuCategory = string;

export interface MenuCategoryDef {
  id: string;
  label: string;
  sortOrder: number;
}

export interface AdminMenuCategoryDef extends MenuCategoryDef {
  labelTh: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  currency: string;
  imageUrl: string;
  ingredients: string[];
  description: string;
  story: string;
  flavorProfile: string[];
  recommendedOccasion: string;
  featured: boolean;
  available: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminMenuItem extends MenuItem {
  nameTh: string;
  ingredientsTh: string[];
  descriptionTh: string;
  storyTh: string;
  flavorProfileTh: string[];
  recommendedOccasionTh: string;
}

export type EventCategory = string;

export interface EventCategoryDef {
  id: string;
  label: string;
  sortOrder: number;
}

export interface AdminEventCategoryDef extends EventCategoryDef {
  labelTh: string;
}

export interface BarEvent {
  id: string;
  title: string;
  date: string; // ISO date, YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  category: EventCategory;
  description: string;
  imageUrl: string;
  location: string;
  bookingUrl: string;
  featured: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminBarEvent extends BarEvent {
  titleTh: string;
  descriptionTh: string;
  locationTh: string;
}

export interface OpeningHoursEntry {
  days: string;
  hours: string;
  daysTh?: string;
  hoursTh?: string;
}

export interface SiteSettings {
  id: string;
  barName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  googleMapsUrl: string;
  reservationUrl: string;
  openingHours: OpeningHoursEntry[];
  findUsImageUrl: string;
  updatedAt: string;
}

export interface AdminSiteSettings extends SiteSettings {
  barNameTh: string;
  taglineTh: string;
  addressTh: string;
}

export interface HomepageContent {
  id: string;
  heroLabel: string;
  heroHeadline: string;
  heroSubtext: string;
  heroImageUrl: string;
  spaceLabel: string;
  spaceHeadline: string;
  spaceBody: string;
  spaceImageUrl: string;
  philosophyHeadline: string;
  philosophySubtext: string;
  craftLabel: string;
  craftHeadline: string;
  craftBody: string;
  craftImageUrl: string;
  menuSectionLabel: string;
  menuSectionHeadline: string;
  eventsSectionLabel: string;
  eventsSectionHeadline: string;
  nightHeadline: string;
  nightImageUrl: string;
  findusLabel: string;
  findusHeadline: string;
  findusImageUrl: string;
  reserveHeadline: string;
  reserveImageUrl: string;
  updatedAt: string;
}

export interface AdminHomepageContent extends HomepageContent {
  heroLabelTh: string;
  heroHeadlineTh: string;
  heroSubtextTh: string;
  spaceLabelTh: string;
  spaceHeadlineTh: string;
  spaceBodyTh: string;
  philosophyHeadlineTh: string;
  philosophySubtextTh: string;
  craftLabelTh: string;
  craftHeadlineTh: string;
  craftBodyTh: string;
  menuSectionLabelTh: string;
  menuSectionHeadlineTh: string;
  eventsSectionLabelTh: string;
  eventsSectionHeadlineTh: string;
  nightHeadlineTh: string;
  findusLabelTh: string;
  findusHeadlineTh: string;
  reserveHeadlineTh: string;
}

export interface StorySectionContent {
  label: string;
  title: string;
  body: string;
  image: string;
  reverse: boolean;
  labelTh?: string;
  titleTh?: string;
  bodyTh?: string;
}

export interface StoryContent {
  id: string;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  sections: StorySectionContent[];
  updatedAt: string;
}

export interface AdminStoryContent extends StoryContent {
  eyebrowTh: string;
  headlineLine1Th: string;
  headlineLine2Th: string;
}

export type ReservationStatus = "pending" | "confirmed" | "cancelled";

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  partySize: number;
  date: string;
  time: string;
  notes: string;
  status: ReservationStatus;
  createdAt: string;
  updatedAt: string;
}
