import { cn } from "@/lib/utils";

type SectionEyebrowProps = {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export function SectionEyebrow({
  children,
  tone = "light",
  className,
}: SectionEyebrowProps) {
  return (
    <p
      className={cn(
        "type-eyebrow",
        tone === "dark" ? "text-bone" : "text-slate",
        className
      )}
    >
      {children}
    </p>
  );
}
