export type CategorySlug =
  | "churna"
  | "daily-care"
  | "oils"
  | "raw-herbs"
  | "syrups"
  | "tablets";

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  tagline: string;
  image: string;
  order: number;
  visible: boolean;
}

export interface ProductVariant {
  label: string;
  price: number;
  sku?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: CategorySlug;
  shortDescription: string;
  description: string;
  price: number;
  defaultPackSize: string;
  variants: ProductVariant[];
  rating: number;
  featured: boolean;
  bestSeller?: boolean;
  images: string[];
  ingredients?: string;
  suggestedRitual?: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  category: string;
  packSize: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface Coupon {
  code: string;
  type: "percentage" | "flat";
  value: number;
  maxDiscount?: number;
  minOrder: number;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  productName: string;
}

export interface HeroSlide {
  id: string;
  badge: string;
  badgeIcon: "leaf" | "droplet" | "grain";
  headline: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  image: string;
  imageAlt: string;
}

export interface JourneyStep {
  id: string;
  title: string;
  description: string;
  icon: "plant" | "sun" | "flame" | "package";
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: "leaf" | "scale" | "handshake" | "recycle";
}

export interface SavedAddress {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinedAt: string;
  addresses: SavedAddress[];
}

export interface DemoOrderItem {
  name: string;
  packSize: string;
  quantity: number;
  price: number;
}

export interface DemoOrder {
  id: string;
  placedAt: string;
  status: "DELIVERED" | "SHIPPED" | "PLACED";
  total: number;
  items: DemoOrderItem[];
}

