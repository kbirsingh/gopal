import { CATEGORIES } from "@/data/categories";
import { COUPONS, PRODUCTS } from "@/data/products";
import { TESTIMONIALS } from "@/data/testimonials";
import { Category, Coupon, Product, Testimonial } from "@/types";

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getVisibleCategories(): Category[] {
  return CATEGORIES.filter((c) => c.visible).sort((a, b) => a.order - b.order);
}

export function getTestimonials(): Testimonial[] {
  return TESTIMONIALS;
}

export function findCouponByCode(code: string): Coupon | undefined {
  const normalized = code.trim().toUpperCase();
  return COUPONS.find((c) => c.code === normalized);
}
