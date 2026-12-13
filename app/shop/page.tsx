import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { getAllProducts, getVisibleCategories } from "@/services/catalogService";

export const metadata: Metadata = {
  title: "Shop Apothecary — Gopal Ayurvedic Center",
  description:
    "Browse small-batch Ayurvedic churnas, cold-pressed oils, tablets, and raw herbs.",
};

export default function ShopPage() {
  const products = getAllProducts();
  const categories = getVisibleCategories();

  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-xl font-body text-body-md text-on-surface-variant">
          Loading apothecary catalogue...
        </div>
      }
    >
      <ShopCatalog products={products} categories={categories} />
    </Suspense>
  );
}
