"use client";

import { FormEvent, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PositionModal, type PositionConfig } from "@/components/shop/PositionModal";
import {
  CATEGORY_LABELS,
  GENDER_LABELS,
  type Product,
} from "@/lib/shop/data";
import { cn } from "@/lib/utils";

type ProductConfiguratorProps = {
  product: Product;
};

type Turnaround = "standard" | "rush";

type Position = {
  key: string;
  label: string;
};

// TODO: per-product available sizes once BigCommerce wires up. For v1, every product
// shows the same six. Real garments vary (one-size aprons, S–4XL hi-vis, etc.).
const SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];

const POSITIONS: Position[] = [
  { key: "front-left-chest", label: "Front left chest" },
  { key: "front-right-chest", label: "Front right chest" },
  { key: "back-middle", label: "Back middle" },
  { key: "back-top", label: "Back top" },
  { key: "left-sleeve", label: "Left sleeve" },
  { key: "right-sleeve", label: "Right sleeve" },
  { key: "other", label: "Other - describe in notes" },
];

const turnaroundOptions = [
  { value: "standard", label: "Standard - 7 business days" },
  { value: "rush", label: "Rush - 3 business days (Plus)" },
];

export function ProductConfigurator({ product }: ProductConfiguratorProps) {
  const [turnaround, setTurnaround] = useState<Turnaround>("standard");
  const [colourHex, setColourHex] = useState(product.colours[0].hex);
  const [positions, setPositions] = useState<Record<string, PositionConfig>>({});
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [modalPosition, setModalPosition] = useState<string | null>(null);
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const selectedColour = useMemo(
    () => product.colours.find((c) => c.hex === colourHex),
    [product.colours, colourHex]
  );

  const totalQuantity = useMemo(
    () => Object.values(quantities).reduce((acc, n) => acc + (n || 0), 0),
    [quantities]
  );

  const configuredPositions = Object.keys(positions);

  const openModal = (key: string) => setModalPosition(key);
  const closeModal = () => setModalPosition(null);

  const savePosition = (config: PositionConfig) => {
    if (!modalPosition) return;
    setPositions((prev) => ({ ...prev, [modalPosition]: config }));
    setModalPosition(null);
  };

  const removePosition = () => {
    if (!modalPosition) return;
    setPositions((prev) => {
      const next = { ...prev };
      delete next[modalPosition];
      return next;
    });
    setModalPosition(null);
  };

  const handleQuantityChange = (size: string, raw: string) => {
    const n = raw === "" ? 0 : Math.max(0, Math.floor(Number(raw) || 0));
    setQuantities((prev) => ({ ...prev, [size]: n }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = {
      productId: product.id,
      productName: product.name,
      manufacturer: product.manufacturer,
      turnaround,
      colour: selectedColour,
      positions,
      quantities,
      totalQuantity,
    };
    // Stubbed backend. Wire to CRM / quote endpoint in a later session.
    console.log("Trade Workwear quote request:", payload);
    setSubmitted(true);
  };

  const activeModalConfig = modalPosition ? positions[modalPosition] : undefined;
  const activeModalLabel = POSITIONS.find((p) => p.key === modalPosition)?.label ?? "";

  if (submitted) {
    return (
      <div className="flex flex-col gap-6 py-12">
        <h2 className="type-h3 text-ink">Quote requested.</h2>
        <p className="type-body-lg text-slate max-w-read">
          We&rsquo;ll review your configuration and come back within one
          business day with a final quote, mockup, and ETA.
        </p>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col gap-10">
        {/* Header */}
        <header className="flex flex-col gap-3">
          <p className="type-mono text-slate">{product.manufacturer}</p>
          <h1 className="type-h2 text-ink">{product.name}</h1>
          <p className="type-mono text-slate">
            {product.code} · {CATEGORY_LABELS[product.category]} ·{" "}
            {GENDER_LABELS[product.gender]}
          </p>
          <p className="type-h3 text-charcoal">
            ${product.priceMin} – ${product.priceMax}
          </p>
        </header>

        {/* Description accordion */}
        <div className="border-y border-concrete">
          <button
            type="button"
            onClick={() => setDescriptionOpen((v) => !v)}
            aria-expanded={descriptionOpen}
            className="w-full flex items-center justify-between py-4 type-body text-ink hover:opacity-70 transition-opacity duration-200"
          >
            <span>Product description</span>
            <span aria-hidden className="type-mono text-slate">
              {descriptionOpen ? "▴" : "▾"}
            </span>
          </button>
          {descriptionOpen && (
            <div className="pb-6 type-body text-charcoal">
              {/* TODO: replace with manufacturer-supplied product copy once BigCommerce wires up. */}
              <p>
                {product.name} from {product.manufacturer}, code{" "}
                <span className="type-mono">{product.code}</span>. Available in{" "}
                {product.colours.length} colour
                {product.colours.length === 1 ? "" : "s"} and sizes S–3XL.
                Suitable for embroidery and print decoration. Full specs,
                fabric composition, and care instructions land here once
                we&rsquo;ve loaded the manufacturer&rsquo;s data.
              </p>
            </div>
          )}
        </div>

        {/* Turnaround */}
        <div className="flex flex-col gap-3">
          <label htmlFor="turnaround" className="type-body-sm text-charcoal">
            How fast do you need it?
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

        {/* Colour picker */}
        <fieldset className="flex flex-col gap-4">
          <legend className="type-body-sm text-charcoal">
            Colour
            {selectedColour && (
              <span className="text-slate"> - {selectedColour.name}</span>
            )}
          </legend>
          <div role="radiogroup" className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {product.colours.map((c) => {
              const active = c.hex === colourHex;
              return (
                <label
                  key={c.hex}
                  title={c.name}
                  className={cn(
                    "relative aspect-square rounded-lg border cursor-pointer transition-colors duration-200 flex items-end",
                    active
                      ? "border-charcoal border-2"
                      : "border-concrete hover:border-charcoal"
                  )}
                  style={{ backgroundColor: c.hex }}
                >
                  <input
                    type="radio"
                    name="colour"
                    value={c.hex}
                    checked={active}
                    onChange={() => setColourHex(c.hex)}
                    className="sr-only"
                  />
                  {active && (
                    <span
                      aria-hidden
                      className="absolute top-2 right-2 h-5 w-5 rounded-full bg-accent text-ink flex items-center justify-center type-mono text-xs"
                    >
                      ✓
                    </span>
                  )}
                  <span className="sr-only">{c.name}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Decoration positions */}
        <fieldset className="flex flex-col gap-4">
          <legend className="type-body-sm text-charcoal">
            Where do you want the decoration?{" "}
            <span className="text-slate">
              ({configuredPositions.length} configured)
            </span>
          </legend>
          <ul className="flex flex-wrap gap-2">
            {POSITIONS.map((pos) => {
              const config = positions[pos.key];
              const isConfigured = Boolean(config);
              return (
                <li key={pos.key}>
                  <button
                    type="button"
                    onClick={() => openModal(pos.key)}
                    className={cn(
                      "h-10 px-4 rounded-full border type-body-sm transition-colors duration-200 flex items-center gap-2",
                      isConfigured
                        ? "bg-ink text-paper border-ink"
                        : "bg-paper text-ink border-concrete hover:border-charcoal"
                    )}
                  >
                    <span>{pos.label}</span>
                    <span aria-hidden className="type-mono">
                      {isConfigured ? "✓" : "+"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {configuredPositions.length > 0 && (
            <ul className="flex flex-col gap-1 type-body-sm text-slate">
              {configuredPositions.map((key) => {
                const pos = POSITIONS.find((p) => p.key === key);
                const config = positions[key];
                const decoration = config?.decoration
                  ? config.decoration === "embroidery"
                    ? "Embroidery"
                    : "Print"
                  : "-";
                return (
                  <li key={key}>
                    <span className="text-charcoal">{pos?.label}:</span>{" "}
                    {decoration}
                    {config?.fileName && (
                      <>
                        {" · "}
                        <span className="type-mono">{config.fileName}</span>
                      </>
                    )}
                    {config?.sendLater && " · artwork to follow"}
                    {config?.width && config?.height && (
                      <>
                        {" · "}
                        {config.width} × {config.height} cm
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </fieldset>

        {/* Tips */}
        <div className="flex flex-col gap-3 rounded-lg border border-concrete p-6">
          <SectionEyebrow tone="light">How decoration works</SectionEyebrow>
          <ul className="flex flex-col gap-2 type-body-sm text-charcoal">
            <li>
              We send a mockup for approval before production starts. Nothing
              goes through the line until you&rsquo;ve signed off.
            </li>
            <li>
              Preferred artwork formats: PDF, AI, EPS, SVG, or PNG at 300dpi.
              We&rsquo;ll clean up vector art before production.
            </li>
          </ul>
        </div>

        {/* Quantities */}
        <fieldset className="flex flex-col gap-4">
          <legend className="type-body-sm text-charcoal">
            How many?{" "}
            <span className="text-slate">
              ({totalQuantity} total)
            </span>
          </legend>
          <div className="grid grid-cols-6 gap-2">
            {SIZES.map((size) => (
              <label key={size} className="flex flex-col gap-2 items-center">
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={quantities[size] ?? 0}
                  onChange={(e) => handleQuantityChange(size, e.target.value)}
                  className="h-12 w-full text-center rounded-md border border-concrete bg-paper text-charcoal type-body focus:outline-none focus-visible:outline-2 focus-visible:outline-charcoal focus-visible:outline-offset-2"
                />
                <span className="type-mono text-slate">{size}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* CTA */}
        <div className="flex flex-col gap-4 items-start">
          <Button variant="primary" type="submit">
            Request a quote
          </Button>
          <p className="type-body-sm text-slate">
            We&rsquo;ll review and come back within one business day with a
            final quote, mockup, and ETA.
          </p>
        </div>
      </form>

      <PositionModal
        isOpen={modalPosition !== null}
        positionLabel={activeModalLabel}
        initialConfig={activeModalConfig}
        onSave={savePosition}
        onRemove={removePosition}
        onClose={closeModal}
      />
    </>
  );
}
