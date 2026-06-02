export interface StoryHighlight {
  id: string;
  title: string;
  coverImage: string;
  image: string;
  category: string;
  description: string;
  durationMs: number;
  slides: {
    title: string;
    description: string;
    image: string;
    tags: string[];
  }[];
}

export interface ContentPillar {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  description: string;
  stats: string;
  details: string[];
  brands: string[];
}

export interface MediaStat {
  label: string;
  value: string;
  change: string;
  icon: string;
}

export interface MapSpot {
  id: string;
  name: string;
  category: 'food' | 'culture' | 'heritage' | 'stay';
  lat: number;   // Visual position X relative to 100
  lng: number;   // Visual position Y relative to 100
  description: string;
  secretTip: string;
  image: string;
  rating: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  brandName?: string;
  campaignType: string;
  budgetRange: string;
  timeline: string;
  message: string;
  createdAt: string;
}
