"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type ProductGalleryProps = {
  productName: string;
  /*
    TODO: once real photography exists, replace `placeholderCount` with an
    `images: string[]` prop and render <Image /> components.
  */
  placeholderCount?: number;
};

export function ProductGallery({
  productName,
  placeholderCount = 3,
}: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const thumbs = Array.from({ length: placeholderCount });

  return (
    <div className="flex flex-col gap-6">
      {/* Hero image placeholder. Swap to <Image /> when real photography is shot. */}
      <div
        role="img"
        aria-label={`${productName} - placeholder image ${active + 1}`}
        className="aspect-square bg-stone/5 rounded-lg"
      />

      {thumbs.length > 1 && (
        <ul className="grid grid-cols-4 gap-3">
          {thumbs.map((_, i) => (
            <li key={i}>
              <button
                type="button"
                aria-label={`Show image ${i + 1}`}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className={cn(
                  "aspect-square w-full rounded-lg border transition-colors duration-200 bg-stone/5",
                  active === i
                    ? "border-charcoal"
                    : "border-concrete hover:border-charcoal"
                )}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
