export type Language = 'ar' | 'en';

export interface ServiceItem {
  id: string;
  number: string;
  titleAr: string;
  titleEn: string;
  shortDescAr: string;
  shortDescEn: string;
  fullDescAr: string;
  fullDescEn: string;
  iconName: string;
  deliverablesAr: string[];
  deliverablesEn: string[];
}

export interface PortfolioItem {
  id: string;
  titleAr: string;
  titleEn: string;
  category: 'business' | 'automotive' | 'ecommerce' | 'booking' | 'webapp';
  categoryLabelAr: string;
  categoryLabelEn: string;
  descriptionAr: string;
  descriptionEn: string;
  technologies: string[];
  featuresAr: string[];
  featuresEn: string[];
  projectUrl?: string;
  imageUrl?: string;
  imageAltAr?: string;
  imageAltEn?: string;
  featured: boolean;
  published: boolean;
  accentColor: string;
  mockupType: 'automotive' | 'marine' | 'optics' | 'tuning';
}

export interface PricingPackage {
  id: string;
  nameAr: string;
  nameEn: string;
  tierBadgeAr?: string;
  tierBadgeEn?: string;
  price: number;
  pricePrefixAr?: string;
  pricePrefixEn?: string;
  popular?: boolean;
  descriptionAr: string;
  descriptionEn: string;
  featuresAr: string[];
  featuresEn: string[];
  disclaimerAr?: string;
  disclaimerEn?: string;
}

export interface PricingComparisonRow {
  labelAr: string;
  labelEn: string;
  starterAr: string;
  starterEn: string;
  proAr: string;
  proEn: string;
  integratedAr: string;
  integratedEn: string;
}

export interface TestimonialItem {
  id: string;
  authorAr: string;
  authorEn: string;
  roleAr: string;
  roleEn: string;
  projectAr: string;
  projectEn: string;
  quoteAr: string;
  quoteEn: string;
}

export interface ProjectInquiry {
  id: string;
  fullName: string;
  businessName: string;
  whatsapp: string;
  email?: string;
  businessCategory: string;
  requestedService: string;
  selectedPackage: string;
  estimatedBudget: string;
  desiredLaunchDate: string;
  hasDomain: 'yes' | 'no' | 'need_help';
  needsDatabaseOrBooking: 'yes' | 'no';
  businessGoals: string;
  projectDescription: string;
  consentPrivacy: boolean;
  createdAt: string;
  status: 'new' | 'contacted' | 'in_progress' | 'completed' | 'archived';
}

export interface FAQItem {
  id: string;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
}

export type UpcomingSystemCategory = 'food_retail' | 'business_ops' | 'ai';

export type UpcomingSystemStatus =
  | 'in_development'
  | 'prototype'
  | 'awaiting_launch';

export type UnifiedPortfolioFilter =
  | 'all'
  | 'automotive'
  | 'food_retail'
  | 'business_ops'
  | 'ai';

export type UnifiedProjectStatus = 'completed' | UpcomingSystemStatus;

export interface UpcomingSystem {
  id: string;
  nameAr: string;
  nameEn: string;
  category: UpcomingSystemCategory;
  status: UpcomingSystemStatus;
  summaryAr: string;
  summaryEn: string;
  featuresAr: [string, string, string];
  featuresEn: [string, string, string];
  iconName:
    | 'QrCode'
    | 'BarChart3'
    | 'Users'
    | 'UtensilsCrossed'
    | 'KanbanSquare'
    | 'Wrench'
    | 'Stamp'
    | 'Car'
    | 'Glasses'
    | 'Ticket'
    | 'AudioWaveform'
    | 'FileSignature';
}
