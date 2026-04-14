export interface Product {
  id: string;
  slug: string;
  title: string;
  brand: string;
  category: string;
  description: string;
  images: string[];
  current_price: number;
  currency: string;
  specs: Record<string, string>;
  rating: number;
  review_count: number;
  availability: string;
  merchant_name: string;
  product_url: string;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  source_type: 'verified_buyer' | 'youtube' | 'reddit' | 'expert_blog' | 'manual';
  source_name: string;
  author: string;
  title: string;
  content: string;
  rating: number;
  url: string;
  sentiment_score: number;
  trust_score: number;
  created_at: string;
}

export interface AISummary {
  id: string;
  product_id: string;
  short_summary: string;
  pros: string[];
  cons: string[];
  best_for: string[];
  not_ideal_for: string[];
  concerns: string[];
  confidence_score: number;
  raw_context: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface CompetitorPrice {
  id: string;
  product_id: string;
  store_name: string;
  price: number;
  shipping_cost: number;
  delivery_estimate: string;
  product_link: string;
  is_best_deal: boolean;
  created_at: string;
}

export interface ChatQuestion {
  id: string;
  product_id: string;
  user_id: string | null;
  question: string;
  answer: string;
  created_at: string;
}

export interface Profile {
  id: string;
  email: string;
  created_at: string;
}

export type AppRole = 'admin' | 'user';

export interface UserRole {
  id: string;
  user_id: string;
  role: AppRole;
}
