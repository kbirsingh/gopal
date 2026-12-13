"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  showRating?: boolean;
}

export function ProductCard({ product, showRating = true }: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, product.defaultPackSize, 1);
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
        <span className="font-title text-title-md text-on-surface tabular-nums">
          ₹{product.price}
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-4 py-2 font-label text-label-md hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
        >
          {added ? "Added" : "Add to Cart"}
        </button>
      </footer>
    </article>
  );
}
