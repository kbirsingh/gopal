import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/services/catalogService";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found — Gopal Ayurvedic Center" };
  }
  return {
    title: `${product.name} — Gopal Ayurvedic Center`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 4);

  return (
    <div className="max-w-7xl w-full mx-auto px-gutter-lg py-gutter-xl">
      <ProductDetailClient product={product} />

      <section className="pt-section mt-section border-t border-outline-variant">
        <Reveal>
          <SectionHeading
            title="Related Products"
            subtitle="More small-batch formulations from our apothecary."
            actionLabel="View all products"
            actionHref="/shop"
          />
        </Reveal>
        <ProductGrid products={related} columns={4} />
      </section>
    </div>
  );
}
