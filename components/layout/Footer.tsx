import Image from "next/image";
import Link from "next/link";
import { CartDrawerTrigger } from "@/components/cart/CartDrawerTrigger";
import { STORE_INFO } from "@/data/homepage";

export function Footer() {
  return (
    <footer className="bg-primary text-on-primary mt-auto">
      <div className="max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-4 flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-primary-container bg-surface-container-lowest shrink-0">
              <Image
                src="/images/logo1.jpeg"
                alt="Gopal Ayurvedic Center"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <span className="font-headline text-headline-md text-on-primary">
              {STORE_INFO.shortName}
            </span>
          </div>
          <p className="font-body text-body-md text-on-primary-container max-w-sm text-pretty">
            Pure, traditional Ayurveda crafted in small batches. Free shipping across India on orders above ₹{STORE_INFO.freeShippingThreshold}.
          </p>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-sm text-on-primary">Shop</h3>
          <Link
            href="/shop"
            className="font-body text-body-sm text-on-primary-container hover:text-on-primary transition-colors"
          >
            All Products
          </Link>
          <Link
            href="/shop?category=churna"
            className="font-body text-body-sm text-on-primary-container hover:text-on-primary transition-colors"
          >
            Churna
          </Link>
          <Link
            href="/shop?category=oils"
            className="font-body text-body-sm text-on-primary-container hover:text-on-primary transition-colors"
          >
            Herbal Oils
          </Link>
          <Link
            href="/shop?category=tablets"
            className="font-body text-body-sm text-on-primary-container hover:text-on-primary transition-colors"
          >
            Tablets
          </Link>
          <Link
            href="/shop?category=raw-herbs"
            className="font-body text-body-sm text-on-primary-container hover:text-on-primary transition-colors"
          >
            Raw Herbs
          </Link>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-sm text-on-primary">
            Policies &amp; Pages
          </h3>
          <Link
            href="/about"
            className="font-body text-body-sm text-on-primary-container hover:text-on-primary transition-colors"
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className="font-body text-body-sm text-on-primary-container hover:text-on-primary transition-colors"
          >
            Contact Us
          </Link>
          <CartDrawerTrigger
            label="Shopping Cart"
            className="font-body text-body-sm text-on-primary-container hover:text-on-primary transition-colors"
          />
          <Link
            href="/account"
            className="font-body text-body-sm text-on-primary-container hover:text-on-primary transition-colors"
          >
            My Account
          </Link>
          <Link
            href="/contact"
            className="font-body text-body-sm text-on-primary-container hover:text-on-primary transition-colors"
          >
            Shipping &amp; Returns Policy
          </Link>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-sm text-on-primary">Contact</h3>
          <div className="flex items-start gap-gutter-sm text-on-primary-container">
            <svg
              className="w-[18px] h-[18px] shrink-0 mt-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span className="font-body text-body-sm tabular-nums">
              {STORE_INFO.phone}
            </span>
          </div>
          <div className="flex items-start gap-gutter-sm text-on-primary-container">
            <svg
              className="w-[18px] h-[18px] shrink-0 mt-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span className="font-body text-body-sm">{STORE_INFO.email}</span>
          </div>
          <div className="flex items-start gap-gutter-sm text-on-primary-container">
            <svg
              className="w-[18px] h-[18px] shrink-0 mt-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="font-body text-body-sm">{STORE_INFO.address}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-container py-gutter-md px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-on-primary-container">
          <p className="font-body text-body-sm">
            © 2026 {STORE_INFO.brandName}. All rights reserved.
          </p>
          <p className="font-body text-body-sm">
            Crafted with classical Indian botanicals
          </p>
        </div>
      </div>
    </footer>
  );
}
