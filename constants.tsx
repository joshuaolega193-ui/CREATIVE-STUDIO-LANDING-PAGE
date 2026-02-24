
import React from 'react';
import { Palette, Share2, Target, Zap, ShieldCheck, Heart } from 'lucide-react';
import { PortfolioCategory, PortfolioItem, Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'design',
    title: 'Visual Identity & Design',
    description: 'I create soulful brand identities that don’t just look good—they feel right. From logos to complete brand systems, I craft visuals that tell your unique story.',
    icon: 'Palette',
    features: ['Custom Logo Design', 'Brand Style Guides', 'Marketing Collateral', 'Premium Print Assets']
  },
  {
    id: 'social',
    title: 'Digital Presence & Growth',
    description: 'Stop posting, start connecting. I manage your social presence with a strategy-first approach, turning followers into a loyal community for your brand.',
    icon: 'Share2',
    features: ['Strategic Content Planning', 'Active Community Growth', 'Engaging Ad Creatives', 'Impactful Performance Reports']
  },
  {
    id: 'strategy',
    title: 'Brand Artistry & Strategy',
    description: 'I help you find your "why" and communicate it to the world. We’ll define your voice, your vibe, and your competitive edge in a crowded digital landscape.',
    icon: 'Target',
    features: ['Market Voice Definition', 'Strategic Positioning', 'Competitive Creative Audit', 'Full Brand Architecture']
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'brand-1',
    title: 'Ethos Sustainable Fashion',
    category: PortfolioCategory.BRAND_IDENTITY,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop',
    description: 'A complete visual rebirth for an eco-conscious label, utilizing organic textures and a minimalist Swiss-inspired grid system.'
  },
  {
    id: 'social-1',
    title: 'Pulse Influencer Growth',
    category: PortfolioCategory.SOCIAL_MEDIA,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop',
    description: 'A three-month intensive strategy that tripled organic reach through high-tempo visual storytelling and interactive community loops.'
  },
  {
    id: 'poster-1',
    title: 'Modernity Art Showcase',
    category: PortfolioCategory.POSTERS_FLYERS,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop',
    description: 'Bold typographic exploration for a contemporary gallery, blending brutalist layouts with high-saturation color palettes.'
  },
  {
    id: 'marketing-1',
    title: 'Growth Engine & SEO',
    category: PortfolioCategory.MARKETING,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    description: 'A data-informed marketing suite designed to convert cold leads into brand advocates through targeted visual funnels.'
  },
  {
    id: 'ui-1',
    title: 'Voyage Travel Dashboard',
    category: PortfolioCategory.UI_MOCKUPS,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    description: 'Intuitive interface design for a modern travel portal, prioritizing seamless user flows and high-definition immersive imagery.'
  }
];

export const WHY_CHOOSE_ME = [
  {
    title: 'Boutique Service',
    description: 'You aren’t just another ticket. I work with a select few clients to ensure your brand gets the dedicated artistry it deserves.',
    icon: <Heart className="w-8 h-8 text-teal-500" />
  },
  {
    title: 'Strategy Meets Art',
    description: 'I don’t just make pretty pictures. Every pixel serves a purpose in your business growth strategy.',
    icon: <Zap className="w-8 h-8 text-teal-500" />
  },
  {
    title: 'Human Collaboration',
    description: 'I value real conversations over sterile emails. We’ll build your brand together, through shared vision and open feedback.',
    icon: <Palette className="w-8 h-8 text-teal-500" />
  },
  {
    title: 'Obsessed with Quality',
    description: 'From the first sketch to the final post, I am meticulous about every detail that represents your brand.',
    icon: <ShieldCheck className="w-8 h-8 text-teal-500" />
  }
];