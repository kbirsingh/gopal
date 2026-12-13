"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { Reveal } from "@/components/ui/Reveal";
import { Product } from "@/types";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addItem, items, updateQuantity, openCart } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Next.js preserves page state across navigations (Activity), so reset the
  // pending quantity when this page is hidden. Cart quantities live in
  // CartContext and are unaffected.
  useLayoutEffect(() => {
    return () => setQuantity(1);
  }, []);

  const activeVariant =
    product.variants[selectedVariantIndex] ?? {
      label: product.defaultPackSize,
      price: product.price,
    };

  const activeImage = product.images[selectedImageIndex] ?? product.images[0];

  // Once this variant is in the bag, the stepper edits the cart quantity
  // directly; otherwise it sets how many units "Add to Cart" will add.
  const cartItem = items.find(
    (item) =>
      item.productId === product.id && item.packSize === activeVariant.label
  );
  const displayQuantity = cartItem ? cartItem.quantity : quantity;

  const handleDecrease = () => {
    if (cartItem) {
      updateQuantity(product.id, activeVariant.label, cartItem.quantity - 1);
    } else {
      setQuantity((q) => Math.max(1, q - 1));
    }
  };

  const handleIncrease = () => {
    if (cartItem) {
      updateQuantity(product.id, activeVariant.label, cartItem.quantity + 1);
    } else {
      setQuantity((q) => q + 1);
    }
  };

  const handleAddToCart = () => {
    addItem(product, activeVariant.label, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant mb-gutter-lg"
      >
        <Link href="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/shop?category=${product.categorySlug}`}
          className="hover:text-primary transition-colors"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-on-surface">{product.name}</span>
      </nav>

      {/* Product Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Gallery */}
        <Reveal className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-3 gap-gutter-md">
              {product.images.map((img, idx) => {
                const isSelected = idx === selectedImageIndex;
                return (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`relative aspect-square rounded-lg overflow-hidden bg-surface-container-low cursor-pointer transition-colors ${
                      isSelected
                        ? "border-2 border-primary"
                        : "border border-outline-variant hover:border-primary"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </Reveal>

        {/* Details */}
        <Reveal delay={120} className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-tertiary-container uppercase tracking-wider">
              {product.category}
              {product.bestSeller ? " · Best Seller" : ""}
            </span>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {product.name}
            </h1>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <span className="inline-flex items-center gap-1 font-label text-label-md text-on-surface tabular-nums">
                <svg
                  className="w-4 h-4 text-accent fill-accent"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z" />
                </svg>
                {product.rating.toFixed(1)}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {product.shortDescription}
              </span>
            </div>
          </div>

          <p className="font-headline text-headline-md text-primary tabular-nums">
            ₹{activeVariant.price}
          </p>

          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {product.description}
          </p>

          {/* Pack Size */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface">
              Select pack size
            </span>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {product.variants.map((variant, idx) => {
                const selected = idx === selectedVariantIndex;
                return (
                  <button
                    key={variant.label}
                    type="button"
                    onClick={() => setSelectedVariantIndex(idx)}
                    className={`rounded-full px-5 py-2 font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                      selected
                        ? "bg-primary text-on-primary"
                        : "bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low"
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <div className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-lowest">
              <button
                type="button"
                onClick={handleDecrease}
                aria-label="Decrease quantity"
                className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
              </button>
              <span className="w-8 text-center font-title text-title-sm tabular-nums">
                {displayQuantity}
              </span>
              <button
                type="button"
                onClick={handleIncrease}
                aria-label="Increase quantity"
                className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>

            {cartItem ? (
              <button
                type="button"
                onClick={openCart}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-8 py-3.5 font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>In Your Bag · View Cart</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-8 py-3.5 font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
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
                <span>{addedFeedback ? "Added to Cart" : "Add to Cart"}</span>
              </button>
            )}
          </div>

          {/* Key Ingredients & Usage */}
          {(product.ingredients || product.suggestedRitual) && (
            <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md mt-gutter-sm">
              {product.ingredients && (
                <div>
                  <h2 className="font-title text-title-sm text-on-surface mb-gutter-xs">
                    Key Ingredients
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {product.ingredients}
                  </p>
                </div>
              )}
              {product.suggestedRitual && (
                <div
                  className={
                    product.ingredients
                      ? "border-t border-outline-variant pt-gutter-md"
                      : ""
                  }
                >
                  <h2 className="font-title text-title-sm text-on-surface mb-gutter-xs">
                    Suggested Ritual
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {product.suggestedRitual}
                  </p>
                </div>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </>
  );
}
