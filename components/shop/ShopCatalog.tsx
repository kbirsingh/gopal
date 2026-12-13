"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Reveal } from "@/components/ui/Reveal";
import { Category, Product } from "@/types";

interface ShopCatalogProps {
  products: Product[];
  categories: Category[];
}

type SortOption = "featured" | "price-asc" | "price-desc";

export function ShopCatalog({ products, categories }: ShopCatalogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("category") ?? "all";
  const initialQuery = searchParams.get("q") ?? "";

  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const handleSelectCategory = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of products) {
      counts[p.categorySlug] = (counts[p.categorySlug] ?? 0) + 1;
    }
    return counts;
  }, [products]);

  const activeCategories = useMemo(
    () => categories.filter((c) => (categoryCounts[c.slug] ?? 0) > 0),
    [categories, categoryCounts]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCat =
        selectedCategory === "all" || p.categorySlug === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl w-full mx-auto px-gutter-lg py-gutter-xl">
      {/* Page Header */}
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-outline-variant mb-gutter-xl">
        <div>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-xs">
            Shop Apothecary
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Small-batch Ayurvedic churnas, oils, tablets, and whole herbs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <div className="relative">
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <input
              id="shop-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search herbs, oils, churnas..."
              className="rounded-full bg-surface-container-lowest border border-outline-variant pl-10 pr-4 py-2 font-body text-body-md text-on-surface w-64 focus:outline-none focus:border-primary"
            />
            <svg
              className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <label
              htmlFor="sort-select"
              className="font-label text-label-md text-on-surface-variant"
            >
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-full bg-surface-container-lowest border border-outline-variant px-4 py-2 font-label text-label-md text-on-surface focus:outline-none focus:border-primary"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Sidebar Filters */}
        <Reveal className="lg:col-span-3 flex flex-col gap-gutter-lg">
          <div className="rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-md text-on-surface">
              Categories
            </h2>
            <div className="flex flex-col gap-gutter-xs">
              <button
                type="button"
                onClick={() => handleSelectCategory("all")}
                className={`text-left px-3 py-2 rounded-md font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-primary text-on-primary"
                    : "text-on-surface hover:bg-surface-container-low"
                }`}
              >
                All Products ({products.length})
              </button>
              {activeCategories.map((cat) => {
                const active = selectedCategory === cat.slug;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.slug)}
                    className={`text-left px-3 py-2 rounded-md font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                      active
                        ? "bg-primary text-on-primary"
                        : "text-on-surface hover:bg-surface-container-low"
                    }`}
                  >
                    {cat.name} ({categoryCounts[cat.slug] ?? 0})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-sm text-on-surface">
              Active Offers
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Apply <span className="font-mono text-mono-sm text-primary">WELCOME10</span> for 10% off orders above ₹499, or{" "}
              <span className="font-mono text-mono-sm text-primary">FESTIVE15</span> on ₹999+.
            </p>
          </div>
        </Reveal>

        {/* Product Grid */}
        <Reveal delay={120} className="lg:col-span-9">
          {filteredProducts.length > 0 ? (
            <ProductGrid
              products={filteredProducts}
              columns={3}
              showRating={false}
            />
          ) : (
            <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-12 text-center flex flex-col items-center gap-gutter-md">
              <p className="font-headline text-title-lg text-on-surface">
                No products match your selection
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleSelectCategory("all");
                  setSearchQuery("");
                }}
                className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-md hover:bg-primary-container transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </div>
  );
}
