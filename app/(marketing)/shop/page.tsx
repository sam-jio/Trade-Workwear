import type { Metadata } from "next";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { products } from "@/lib/shop/data";

export const metadata: Metadata = {
  title: "The catalogue - Trade Workwear",
  description:
    "Workwear, decoration, print, merchandise. Everything we run through our ACT facility. 7 day average turnaround on decorated orders.",
};

export default function ShopPage() {
  return (
    <main className="bg-paper">
      <section className="mx-auto max-w-shell px-6 md:px-16 py-section">
        <h1 className="type-h1 text-ink max-w-read">The catalogue.</h1>
        <p className="type-body-lg text-charcoal max-w-read mt-8">
          Workwear, decoration, print, merchandise. Everything we run through
          our ACT facility.
        </p>

        <div className="mt-16">
          <ShopBrowser products={products} />
        </div>
      </section>
    </main>
  );
}
