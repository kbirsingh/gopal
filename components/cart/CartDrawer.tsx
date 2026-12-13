"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { STORE_INFO } from "@/data/homepage";

export function CartDrawer() {
  const {
    items,
    totalCount,
    subtotal,
    appliedCoupon,
    discount,
    shipping,
    total,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    applyCouponCode,
    clearCoupon,
  } = useCart();

  const router = useRouter();
  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, closeCart]);

  const handleApplyCoupon = (e: FormEvent) => {
    e.preventDefault();
    const res = applyCouponCode(couponInput);
    setCouponFeedback(res);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end ${
        isCartOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      aria-hidden={!isCartOpen}
    >
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-on-surface/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          isCartOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Right-side Sliding Drawer */}
      <aside
        inert={!isCartOpen}
        className={`relative z-10 w-full max-w-md bg-surface-container-lowest h-full flex flex-col border-l border-outline-variant shadow-2xl transition-transform duration-300 ease-out ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="px-gutter-lg py-gutter-lg border-b border-outline-variant flex items-start justify-between gap-gutter-md bg-surface">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Shopping Bag
            </h2>
            <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant mt-0.5 tabular-nums">
              {totalCount} {totalCount === 1 ? "item" : "items"} selected
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            <span className="w-9 h-9 rounded-full border border-outline-variant bg-surface-container-lowest flex items-center justify-center">
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </span>
            <span className="font-label text-[10px] uppercase tracking-wider">
              Close
            </span>
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-lg">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-gutter-md py-12">
              <div className="w-14 h-14 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-primary">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="20" r="1.5" />
                  <circle cx="17" cy="20" r="1.5" />
                  <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 8H6" />
                </svg>
              </div>
              <p className="font-headline text-title-lg text-on-surface">
                Your bag is empty
              </p>
              <p className="font-body text-body-sm text-on-surface-variant max-w-xs">
                Explore our small-batch churnas, cold-pressed oils, and herbs to begin your daily routine.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-md hover:bg-primary-container transition-colors"
              >
                Browse Apothecary
              </Link>
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-outline-variant">
              {items.map((item) => (
                <article
                  key={`${item.productId}-${item.packSize}`}
                  className="py-gutter-md first:pt-0 flex items-start gap-gutter-md"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeCart}
                    className="relative w-20 h-20 rounded-md overflow-hidden border border-outline-variant bg-surface-container-low shrink-0"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeCart}
                        className="font-title text-title-sm text-on-surface hover:text-primary transition-colors truncate"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.packSize)}
                        aria-label={`Remove ${item.name}`}
                        className="text-on-surface-variant hover:text-error p-1 -mr-1 cursor-pointer"
                      >
                        <svg
                          className="w-3.5 h-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                    </div>

                    <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                      {item.category} · {item.packSize}
                    </span>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-low">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.packSize,
                              item.quantity - 1
                            )
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-on-surface hover:text-primary cursor-pointer"
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                          >
                            <path d="M5 12h14" />
                          </svg>
                        </button>
                        <span className="w-6 text-center font-title text-body-sm tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.packSize,
                              item.quantity + 1
                            )
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-on-surface hover:text-primary cursor-pointer"
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                          >
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                        </button>
                      </div>

                      <span className="font-title text-title-sm text-on-surface tabular-nums">
                        ₹{item.unitPrice * item.quantity}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="border-t border-outline-variant bg-surface p-gutter-lg flex flex-col gap-gutter-md">
            {/* Coupon */}
            <form onSubmit={handleApplyCoupon} className="flex flex-col gap-1.5">
              <div className="flex gap-gutter-xs">
                <label htmlFor="drawer-coupon-input" className="sr-only">
                  Coupon code
                </label>
                <input
                  id="drawer-coupon-input"
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon (WELCOME10)"
                  className="flex-1 min-w-0 rounded-full bg-surface-container-lowest border border-outline-variant px-3.5 py-1.5 font-mono text-mono-sm text-on-surface focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="rounded-full bg-surface-container-lowest border border-outline-variant px-4 py-1.5 font-label text-label-md text-primary hover:bg-surface-container cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {appliedCoupon && (
                <div className="flex items-center justify-between text-body-sm text-primary">
                  <span>
                    Applied:{" "}
                    <span className="font-mono text-mono-sm">
                      {appliedCoupon.code}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      clearCoupon();
                      setCouponFeedback(null);
                    }}
                    className="underline hover:text-error cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}
              {couponFeedback && (
                <p
                  className={`font-body text-body-sm ${
                    couponFeedback.ok ? "text-primary" : "text-error"
                  }`}
                >
                  {couponFeedback.message}
                </p>
              )}
            </form>

            {/* Totals */}
            <div className="flex flex-col gap-1.5 border-t border-outline-variant pt-gutter-sm">
              <div className="flex items-center justify-between font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                <span>Subtotal</span>
                <span className="tabular-nums text-on-surface">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between font-label text-label-sm uppercase tracking-wider text-primary">
                  <span>Discount</span>
                  <span className="tabular-nums">-₹{discount}</span>
                </div>
              )}
              <div className="flex items-center justify-between font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                <span>Shipping</span>
                <span className="tabular-nums text-on-surface">
                  {shipping === 0 ? "Complimentary" : `₹${shipping}`}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-outline-variant pt-gutter-sm">
              <span className="font-headline text-title-lg text-on-surface">
                Total
              </span>
              <span className="font-headline text-headline-md text-primary tabular-nums">
                ₹{total}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                closeCart();
                router.push("/checkout");
              }}
              className="w-full rounded-full bg-primary text-on-primary py-3.5 font-label text-label-lg uppercase tracking-wider hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
            >
              Proceed to Checkout
            </button>

            <p className="font-body text-body-sm text-on-surface-variant text-center">
              {subtotal >= STORE_INFO.freeShippingThreshold
                ? "Complimentary shipping unlocked"
                : `Free shipping on orders above ₹${STORE_INFO.freeShippingThreshold}`}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
