
export enum PortfolioCategory {
  ALL = 'All',
  BRAND_IDENTITY = 'Brand Identity',
  SOCIAL_MEDIA = 'Social Media',
  POSTERS_FLYERS = 'Posters & Flyers',
  MARKETING = 'Marketing Materials',
  UI_MOCKUPS = 'UI Mockups'
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  type: 'image' | 'video';
  url: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
