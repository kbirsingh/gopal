import { Product } from "@/types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  columns?: 3 | 4;
  showRating?: boolean;
}

export function ProductGrid({
  products,
  columns = 4,
  showRating = true,
}: ProductGridProps) {
  const gridCols =
    columns === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={`grid ${gridCols} gap-gutter-lg items-stretch`}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          showRating={showRating}
        />
      ))}
    </div>
  );
}
