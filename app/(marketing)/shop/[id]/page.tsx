import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { ProductConfigurator } from "@/components/shop/ProductConfigurator";
import { getAllProductIds, getProductById } from "@/lib/shop/data";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return getAllProductIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "Product not found - Trade Workwear" };
  return {
    title: `${product.name} - Trade Workwear`,
    description: `${product.name} from ${product.manufacturer}. Available in ${product.colours.length} colour${product.colours.length === 1 ? "" : "s"}. 7 day average turnaround on decorated orders.`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  return (
    <main className="bg-paper">
      <section className="mx-auto max-w-shell px-6 md:px-16 py-section">
        <Link
          href="/shop"
          className="type-body-sm text-slate underline-offset-[6px] decoration-1 hover:underline hover:text-charcoal"
        >
          ← Back to the catalogue
        </Link>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
          <ProductGallery productName={product.name} />
          <ProductConfigurator product={product} />
        </div>
      </section>
    </main>
  );
}
