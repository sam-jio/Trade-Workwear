"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { cn } from "@/lib/utils";
import { ContactForm } from "./ContactForm";

type IntentKey = "trade-account" | "quote" | "human" | "support";

type Tile = {
  key: IntentKey;
  number: string;
  title: string;
  description: string;
};

const tiles: Tile[] = [
  {
    key: "trade-account",
    number: "01",
    title: "Set up a Trade Account.",
    description: "For businesses that want workwear sorted properly.",
  },
  {
    key: "quote",
    number: "02",
    title: "Get a quote.",
    description: "For one-off orders, branded merch, print, or a custom job.",
  },
  {
    key: "human",
    number: "03",
    title: "Talk to a human.",
    description:
      "For everything else - questions, ideas, existing orders, partnerships.",
  },
  {
    key: "support",
    number: "04",
    title: "Existing customer support.",
    description: "For order status, returns, or account help.",
  },
];

export function IntentSection() {
  const [selected, setSelected] = useState<IntentKey | null>(null);

  const toggle = (key: IntentKey) => {
    setSelected((prev) => (prev === key ? null : key));
  };

  return (
    <section
      id="intent"
      className="mx-auto max-w-shell px-6 md:px-16 py-section"
    >
      <SectionEyebrow tone="light">Your options</SectionEyebrow>
      <h2 className="type-h2 text-ink max-w-read mt-4">
        What can we help with?
      </h2>

      <div
        role="group"
        aria-label="Choose what you need"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12"
      >
        {tiles.map((tile) => {
          const isSelected = selected === tile.key;
          return (
            <button
              key={tile.key}
              type="button"
              aria-pressed={isSelected}
              onClick={() => toggle(tile.key)}
              className={cn(
                "text-left p-8 rounded-lg border bg-paper transition-colors duration-200",
                "focus:outline-none focus-visible:outline-2 focus-visible:outline-charcoal focus-visible:outline-offset-2",
                isSelected
                  ? "border-charcoal"
                  : "border-concrete hover:border-charcoal"
              )}
            >
              <span
                className={cn(
                  "type-mono block",
                  isSelected ? "text-charcoal" : "text-slate"
                )}
              >
                {tile.number}
              </span>
              <span className="type-h3 text-ink block mt-3">{tile.title}</span>
              <span className="type-body text-slate block mt-3">
                {tile.description}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-16 md:mt-24">
        {selected === "trade-account" ? (
          <TradeAccountBlock />
        ) : selected === "support" ? (
          <SupportBlock />
        ) : selected === "quote" ? (
          <ContactForm
            heading="Tell us what you need quoted."
            needLabel={"What’s the quote for?"}
          />
        ) : (
          <ContactForm
            heading="Tell us what you need."
            needLabel="What do you need?"
          />
        )}
      </div>
    </section>
  );
}

function TradeAccountBlock() {
  return (
    <div className="max-w-[35rem] mx-auto py-12">
      <h3 className="type-h3 text-ink">
        Set up a Trade Account in two minutes.
      </h3>
      <p className="type-body-lg text-slate mt-6">
        Tell us about your business and we&rsquo;ll be in touch within one
        business day.
      </p>
      <div className="mt-12">
        <Button variant="primary" href="/trade-account">
          Apply for a Trade Account
        </Button>
      </div>
    </div>
  );
}

function SupportBlock() {
  return (
    <div className="max-w-[35rem] mx-auto py-12">
      <SectionEyebrow tone="light">Existing customer support</SectionEyebrow>
      <a
        href="tel:+61261891275"
        className="type-h2 text-ink block mt-3 underline-offset-[6px] decoration-1 hover:underline"
      >
        (02) 6189 1275
      </a>
      <a
        href="mailto:hello@tradeworkwear.com.au"
        className="type-body-lg text-charcoal block mt-6 underline-offset-[6px] decoration-1 hover:underline"
      >
        hello@tradeworkwear.com.au
      </a>
      <p className="type-body-lg text-slate mt-3">
        Monday to Friday, 8am–5pm AEST
      </p>
    </div>
  );
}
