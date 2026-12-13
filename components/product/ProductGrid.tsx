import { Product } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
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
      {products.map((product, index) => (
        <Reveal
          key={product.id}
          delay={Math.min(index, 8) * 70}
          className="h-full"
        >
          <ProductCard product={product} showRating={showRating} />
        </Reveal>
      ))}
    </div>
  );
}
