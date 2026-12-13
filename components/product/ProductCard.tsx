"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  showRating?: boolean;
}

export function ProductCard({ product, showRating = true }: ProductCardProps) {
  const { addItem, items, updateQuantity, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Next.js preserves page state across navigations (Activity), so reset the
  // pending quantity when this card is hidden. Cart quantities live in
  // CartContext and are unaffected.
  useLayoutEffect(() => {
    return () => setQuantity(1);
  }, []);

  const packSize = product.defaultPackSize;
  const cartItem = items.find(
    (item) => item.productId === product.id && item.packSize === packSize
  );
  const displayQuantity = cartItem ? cartItem.quantity : quantity;

  const handleDecrease = () => {
    if (cartItem) {
      updateQuantity(product.id, packSize, cartItem.quantity - 1);
    } else {
      setQuantity((q) => Math.max(1, q - 1));
    }
  };

  const handleIncrease = () => {
    if (cartItem) {
      updateQuantity(product.id, packSize, cartItem.quantity + 1);
    } else {
      setQuantity((q) => q + 1);
    }
  };

  const handleAdd = () => {
    addItem(product, packSize, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="h-full rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md transition-colors duration-state-change hover:border-primary">
      <div className="flex flex-col gap-gutter-sm">
        <Link
          href={`/products/${product.slug}`}
          className="relative block aspect-square rounded-md overflow-hidden bg-surface-container-low"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-surface-enter hover:scale-[1.03]"
          />
        </Link>
        <div className="flex items-center justify-between gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface-variant">
            {product.category} · {product.defaultPackSize}
          </span>
          {showRating && (
            <span className="inline-flex items-center gap-0.5 font-label text-label-sm text-on-surface tabular-nums">
              <svg
                className="w-3.5 h-3.5 text-accent fill-accent"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z" />
              </svg>
              {product.rating.toFixed(1)}
            </span>
          )}
        </div>
        <Link
          href={`/products/${product.slug}`}
          className="font-title text-title-md text-on-surface hover:text-primary transition-colors"
        >
          {product.name}
        </Link>
        <p className="font-body text-body-sm text-on-surface-variant">
          {product.shortDescription}
        </p>
      </div>

      <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
        <span className="font-title text-title-md text-on-surface tabular-nums shrink-0">
          ₹{product.price}
        </span>
        <div className="flex items-center gap-gutter-xs">
          <div className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-lowest">
            <button
              type="button"
              onClick={handleDecrease}
              aria-label={`Decrease quantity of ${product.name}`}
              className="w-8 h-8 flex items-center justify-center text-on-surface hover:text-primary cursor-pointer"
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
              {displayQuantity}
            </span>
            <button
              type="button"
              onClick={handleIncrease}
              aria-label={`Increase quantity of ${product.name}`}
              className="w-8 h-8 flex items-center justify-center text-on-surface hover:text-primary cursor-pointer"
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

          {cartItem ? (
            <button
              type="button"
              onClick={openCart}
              aria-label={`View ${product.name} in cart`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="17" cy="20" r="1.5" />
                <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 8H6" />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-4 py-2 font-label text-label-md hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
            >
              {added ? "Added" : "Add"}
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
