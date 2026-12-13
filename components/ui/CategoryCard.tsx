import Image from "next/image";
import Link from "next/link";
import { Category } from "@/types";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/shop?category=${category.slug}`}
      className="group h-full rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col items-center text-center gap-gutter-sm transition-colors duration-state-change hover:border-primary"
    >
      <div className="relative w-24 h-24 rounded-full overflow-hidden border border-outline-variant bg-surface-container-low shrink-0">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="96px"
          className="object-cover"
        />
      </div>
      <h3 className="font-title text-title-sm text-on-surface group-hover:text-primary transition-colors">
        {category.name}
      </h3>
      <p className="font-body text-body-sm text-on-surface-variant">
        {category.tagline}
      </p>
    </Link>
  );
}
