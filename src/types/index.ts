export type ProductCategory = 'tas' | 'dekorasi' | 'fashion' | 'dapur';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  image: string;
  features: string[];
  popular?: boolean;
}

export type CartItem = Product & {
  quantity: number;
};

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  platform: 'facebook' | 'instagram' | 'tiktok';
  industry: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    before: string;
    after: string;
    improvement: string;
  }[];
  testimonial: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface CompletedOrder {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: string;
  amountPaid?: number;
  change?: number;
  createdAt: string;
}
