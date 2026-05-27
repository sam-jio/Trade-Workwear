import { Ref } from "react";
import { cn } from "@/lib/utils";

type FieldTone = "light" | "dark";
type FieldAs = "input" | "textarea" | "select";

export type FieldOption = {
  value: string;
  label: string;
};

type FieldProps = {
  name: string;
  label: string;
  type?: string;
  defaultValue?: string;
  placeholder?: string;
  helper?: string;
  error?: string;
  required?: boolean;
  as?: FieldAs;
  rows?: number;
  tone?: FieldTone;
  className?: string;
  options?: FieldOption[];
  placeholderOption?: string;
  ref?: Ref<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;
};

export function Field({
  name,
  label,
  type = "text",
  defaultValue,
  placeholder,
  helper,
  error,
  required,
  as = "input",
  rows = 4,
  tone = "light",
  className,
  options,
  placeholderOption,
  ref,
}: FieldProps) {
  const describedBy = error
    ? `${name}-error`
    : helper
      ? `${name}-helper`
      : undefined;

  const isDark = tone === "dark";

  const labelClasses = cn(
    "type-body-sm",
    isDark ? "text-paper" : "text-charcoal"
  );

  const fieldClasses = cn(
    "w-full px-4 rounded-md border",
    isDark
      ? "bg-surface border-steel text-paper placeholder:text-bone"
      : "bg-paper border-concrete text-charcoal placeholder:text-slate",
    "focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2",
    isDark ? "focus-visible:outline-accent" : "focus-visible:outline-charcoal",
    error && "border-error",
    as === "textarea" ? "py-3 min-h-32 resize-y type-body" : "h-12 type-body",
    className
  );

  const helperClasses = cn(
    "type-body-sm",
    isDark ? "text-bone" : "text-slate"
  );

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className={labelClasses}>
        {label}
      </label>
      {as === "textarea" && (
        <textarea
          ref={ref as Ref<HTMLTextAreaElement>}
          id={name}
          name={name}
          rows={rows}
          defaultValue={defaultValue}
          placeholder={placeholder}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={fieldClasses}
        />
      )}
      {as === "select" && (
        <select
          ref={ref as Ref<HTMLSelectElement>}
          id={name}
          name={name}
          defaultValue={defaultValue ?? ""}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={fieldClasses}
        >
          {placeholderOption && (
            <option value="" disabled>
              {placeholderOption}
            </option>
          )}
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      )}
      {as === "input" && (
        <input
          ref={ref as Ref<HTMLInputElement>}
          id={name}
          name={name}
          type={type}
          defaultValue={defaultValue}
          placeholder={placeholder}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={fieldClasses}
        />
      )}
      {helper && !error && (
        <p id={`${name}-helper`} className={helperClasses}>
          {helper}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="type-body-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
