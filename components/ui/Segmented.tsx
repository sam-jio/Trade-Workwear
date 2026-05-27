"use client";

import { cn } from "@/lib/utils";

type Option = {
  value: string;
  label: string;
};

type SegmentedTone = "light" | "dark";

type SegmentedProps = {
  name: string;
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  tone?: SegmentedTone;
};

export function Segmented({
  name,
  label,
  options,
  value,
  onChange,
  tone = "light",
}: SegmentedProps) {
  const isDark = tone === "dark";

  const legendClasses = cn(
    "type-body-sm",
    isDark ? "text-paper" : "text-charcoal"
  );

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className={legendClasses}>{label}</legend>
      <div role="radiogroup" className="grid grid-cols-3 gap-2">
        {options.map((opt) => {
          const selected = value === opt.value;
          return (
            <label
              key={opt.value}
              className={cn(
                "h-12 px-4 rounded-md border cursor-pointer flex items-center justify-center type-body-sm transition-colors duration-200",
                selected
                  ? isDark
                    ? "bg-paper text-ink border-paper"
                    : "bg-ink text-paper border-ink"
                  : isDark
                    ? "border-steel text-paper hover:border-paper"
                    : "border-concrete text-charcoal hover:border-charcoal",
                "focus-within:outline-2 focus-within:outline-offset-2",
                isDark ? "focus-within:outline-accent" : "focus-within:outline-charcoal"
              )}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={selected}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
