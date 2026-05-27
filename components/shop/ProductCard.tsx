import Link from "next/link";
import type { Product } from "@/lib/shop/data";
import { CATEGORY_LABELS } from "@/lib/shop/data";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  href?: string;
  className?: string;
};

const MAX_VISIBLE_SWATCHES = 4;

const formatPrice = (n: number) => `$${n}`;

export function ProductCard({ product, href, className }: ProductCardProps) {
  const visibleColours = product.colours.slice(0, MAX_VISIBLE_SWATCHES);
  const remainingColours = product.colours.length - visibleColours.length;
  const linkHref = href ?? `/shop/${product.id}`;

  return (
    <Link
      href={linkHref}
      className={cn(
        "group block rounded-lg border border-concrete bg-paper transition-colors duration-200 hover:border-charcoal focus:outline-none focus-visible:outline-2 focus-visible:outline-charcoal focus-visible:outline-offset-2",
        className
      )}
    >
      <div className="relative">
        {/* Product image placeholder. Once real photography is shot, replace with <Image /> at the same aspect ratio. */}
        <div className="aspect-square bg-stone/5 rounded-t-lg" />
        <span className="type-eyebrow text-slate absolute top-4 left-4 px-2 py-1 bg-paper/90 rounded">
          {CATEGORY_LABELS[product.category]}
        </span>
      </div>
      <div className="p-5 flex flex-col gap-2">
        <h3 className="type-h4 text-ink">{product.name}</h3>
        <p className="type-mono text-slate">{product.code}</p>
        <p className="type-body-sm text-slate">{product.manufacturer}</p>
        <p className="type-body text-charcoal font-medium mt-2">
          {formatPrice(product.priceMin)} – {formatPrice(product.priceMax)}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            {visibleColours.map((c) => (
              <span
                key={c.hex}
                aria-label={c.name}
                title={c.name}
                className="block h-4 w-4 rounded-full border border-concrete"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
          {remainingColours > 0 && (
            <span className="type-eyebrow text-slate">+{remainingColours}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
