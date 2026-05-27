"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import {
  CATEGORY_LABELS,
  GENDER_LABELS,
  type Gender,
  type Product,
  type ProductCategory,
} from "@/lib/shop/data";
import { cn } from "@/lib/utils";

type ShopBrowserProps = {
  products: Product[];
};

type CategoryKey = ProductCategory | "all";
type Turnaround = "standard" | "rush";
type PerPage = 12 | 24 | 48;

const CATEGORY_ORDER: CategoryKey[] = [
  "all",
  "workwear",
  "hi-vis",
  "corporate",
  "hospitality",
  "safety",
  "branded",
];

const GENDER_ORDER: Gender[] = ["men", "women", "unisex"];

const turnaroundOptions = [
  { value: "standard", label: "Standard - 7 business days" },
  { value: "rush", label: "Rush - 3 business days (Plus)" },
];

const perPageOptions: PerPage[] = [12, 24, 48];

/*
  TODO: migrate filter state to URL search params once BigCommerce wires up. Shareable
  filtered views are valuable for procurement. useState is the v1 simplification.
*/

export function ShopBrowser({ products }: ShopBrowserProps) {
  const [turnaround, setTurnaround] = useState<Turnaround>("standard");
  const [category, setCategory] = useState<CategoryKey>("all");
  const [gender, setGender] = useState<Set<Gender>>(new Set());
  const [brand, setBrand] = useState<Set<string>>(new Set());
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState<PerPage>(12);

  const allManufacturers = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.manufacturer))).sort(
      (a, b) => a.localeCompare(b)
    );
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (gender.size > 0 && !gender.has(p.gender)) return false;
      if (brand.size > 0 && !brand.has(p.manufacturer)) return false;
      return true;
    });
  }, [products, category, gender, brand]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const firstIndex = (safePage - 1) * perPage;
  const lastIndex = Math.min(firstIndex + perPage, filtered.length);
  const visible = filtered.slice(firstIndex, lastIndex);

  const anyFilterActive =
    category !== "all" || gender.size > 0 || brand.size > 0;

  const handleCategoryChange = (next: CategoryKey) => {
    setCategory(next);
    setPage(1);
  };

  const toggleGender = (g: Gender) => {
    setGender((prev) => {
      const next = new Set(prev);
      if (next.has(g)) next.delete(g);
      else next.add(g);
      return next;
    });
    setPage(1);
  };

  const toggleBrand = (b: string) => {
    setBrand((prev) => {
      const next = new Set(prev);
      if (next.has(b)) next.delete(b);
      else next.add(b);
      return next;
    });
    setPage(1);
  };

  const clearFilters = () => {
    setCategory("all");
    setGender(new Set());
    setBrand(new Set());
    setPage(1);
  };

  const handlePerPageChange = (next: PerPage) => {
    setPerPage(next);
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-12">
      {/* Turnaround. Inline controlled select rather than the uncontrolled Field component. */}
      <div className="max-w-xs flex flex-col gap-2">
        <label htmlFor="turnaround" className="type-body-sm text-charcoal">
          Turnaround
        </label>
        <select
          id="turnaround"
          name="turnaround"
          value={turnaround}
          onChange={(e) => setTurnaround(e.target.value as Turnaround)}
          className="h-12 px-4 rounded-md border border-concrete bg-paper text-charcoal type-body focus:outline-none focus-visible:outline-2 focus-visible:outline-charcoal focus-visible:outline-offset-2"
        >
          {turnaroundOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Primary: Category tabs */}
      <nav aria-label="Category" className="border-b border-concrete">
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 pb-4">
          {CATEGORY_ORDER.map((key) => {
            const active = category === key;
            const label = key === "all" ? "All" : CATEGORY_LABELS[key];
            return (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => handleCategoryChange(key)}
                  aria-pressed={active}
                  className={cn(
                    "type-body underline-offset-[6px] decoration-1 transition-opacity duration-200",
                    active
                      ? "text-ink underline decoration-accent"
                      : "text-charcoal hover:opacity-70"
                  )}
                >
                  {label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Secondary: Gender chips + Advanced toggle + Clear filters */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ul aria-label="Gender" className="flex flex-wrap items-center gap-2">
            {GENDER_ORDER.map((g) => {
              const active = gender.has(g);
              return (
                <li key={g}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleGender(g)}
                    className={cn(
                      "h-9 px-4 rounded-full border type-body-sm transition-colors duration-200",
                      active
                        ? "bg-ink text-paper border-ink"
                        : "bg-paper text-ink border-concrete hover:border-charcoal hover:bg-stone/5"
                    )}
                  >
                    {GENDER_LABELS[g]}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-6">
            {anyFilterActive && (
              <button
                type="button"
                onClick={clearFilters}
                className="type-body-sm text-slate underline-offset-[6px] decoration-1 hover:underline hover:text-charcoal"
              >
                Clear filters
              </button>
            )}
            <button
              type="button"
              onClick={() => setAdvancedOpen((v) => !v)}
              aria-expanded={advancedOpen}
              aria-controls="advanced-filters"
              className="type-body-sm text-charcoal underline-offset-[6px] decoration-1 hover:underline"
            >
              {advancedOpen ? "Hide" : "Show"} advanced filters{" "}
              <span aria-hidden>{advancedOpen ? "▴" : "▾"}</span>
            </button>
          </div>
        </div>

        {advancedOpen && (
          <div
            id="advanced-filters"
            className="rounded-lg border border-concrete p-8"
          >
            <p className="type-stat-label text-slate mb-4">
              Manufacturer brand
            </p>
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3">
              {allManufacturers.map((m) => {
                const active = brand.has(m);
                return (
                  <li key={m}>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => toggleBrand(m)}
                        className="h-4 w-4 rounded border-concrete accent-ink"
                      />
                      <span className="type-body-sm text-charcoal">{m}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Grid or empty state */}
      {visible.length === 0 ? (
        <div className="flex flex-col items-start gap-6 py-16">
          <p className="type-body-lg text-charcoal">
            No products match the current filters.
          </p>
          <p className="type-body text-slate">
            Try removing a filter or browsing all products.
          </p>
          {anyFilterActive && (
            <button
              type="button"
              onClick={clearFilters}
              className="type-body-sm text-charcoal underline underline-offset-[6px] decoration-1 hover:opacity-70"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {visible.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}

      {/* Pagination row */}
      {visible.length > 0 && (
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-t border-concrete pt-8">
          <p className="type-mono text-slate">
            Showing {firstIndex + 1}–{lastIndex} of {filtered.length} products
          </p>

          <Pagination
            page={safePage}
            totalPages={totalPages}
            onChange={setPage}
          />

          <PerPageSelect value={perPage} onChange={handlePerPageChange} />
        </div>
      )}
    </div>
  );
}

function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (n: number) => void;
}) {
  if (totalPages <= 1) {
    return <span className="type-mono text-slate">Page 1 of 1</span>;
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const prevDisabled = page === 1;
  const nextDisabled = page === totalPages;

  return (
    <nav aria-label="Pagination" className="flex items-center gap-4">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={prevDisabled}
        className={cn(
          "type-mono text-charcoal underline-offset-[6px] decoration-1 transition-opacity duration-200",
          prevDisabled
            ? "opacity-30 cursor-not-allowed"
            : "hover:opacity-70"
        )}
      >
        ← Previous
      </button>
      <ul className="flex items-center gap-3">
        {pages.map((n) => {
          const active = n === page;
          return (
            <li key={n}>
              <button
                type="button"
                onClick={() => onChange(n)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "type-mono min-w-[1.5rem] text-center transition-opacity duration-200",
                  active
                    ? "text-ink underline decoration-accent underline-offset-[6px] decoration-1"
                    : "text-charcoal hover:opacity-70"
                )}
              >
                {n}
              </button>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={nextDisabled}
        className={cn(
          "type-mono text-charcoal underline-offset-[6px] decoration-1 transition-opacity duration-200",
          nextDisabled
            ? "opacity-30 cursor-not-allowed"
            : "hover:opacity-70"
        )}
      >
        Next →
      </button>
    </nav>
  );
}

function PerPageSelect({
  value,
  onChange,
}: {
  value: PerPage;
  onChange: (n: PerPage) => void;
}) {
  return (
    <label className="flex items-center gap-3 type-mono text-slate">
      Per page
      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value) as PerPage)}
        className="h-10 rounded-md border border-concrete bg-paper px-3 type-mono text-charcoal focus:outline-none focus-visible:outline-2 focus-visible:outline-charcoal focus-visible:outline-offset-2"
      >
        {perPageOptions.map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>
    </label>
  );
}
