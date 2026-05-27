import { cn } from "@/lib/utils";

type StatBlockSize = "sm" | "md" | "lg";
type StatBlockTone = "light" | "dark";

type StatBlockProps = {
  value: string;
  label: string;
  size?: StatBlockSize;
  tone?: StatBlockTone;
  divider?: boolean;
  className?: string;
};

const sizeUtility: Record<StatBlockSize, string> = {
  lg: "type-stat",
  md: "type-stat-md",
  sm: "type-stat-sm",
};

export function StatBlock({
  value,
  label,
  size = "lg",
  tone = "light",
  divider = false,
  className,
}: StatBlockProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      {divider && (
        <span
          aria-hidden
          className={cn(
            "block w-12 h-px mb-6",
            tone === "dark" ? "bg-steel" : "bg-concrete"
          )}
        />
      )}
      <span
        className={cn(
          sizeUtility[size],
          tone === "dark" ? "text-paper" : "text-ink"
        )}
      >
        {value}
      </span>
      <span
        className={cn(
          "type-stat-label mt-4",
          tone === "dark" ? "text-bone" : "text-slate"
        )}
      >
        {label}
      </span>
    </div>
  );
}
