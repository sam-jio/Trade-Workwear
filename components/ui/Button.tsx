import Link from "next/link";
import { AnchorHTMLAttributes, ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";
type Tone = "light" | "dark";

const base =
  "inline-flex items-center justify-center h-12 px-7 rounded-md font-medium text-base transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<Variant, Record<Tone, string>> = {
  primary: {
    light: "bg-accent text-ink hover:bg-accent-hover",
    dark: "bg-accent text-ink hover:bg-accent-hover",
  },
  secondary: {
    light:
      "bg-transparent text-charcoal border border-charcoal hover:border-ink",
    dark: "bg-transparent text-paper border border-bone hover:border-paper",
  },
};

const isProtocolHref = (href: string) =>
  /^(https?:|tel:|mailto:|#)/i.test(href);

type CommonProps = {
  variant?: Variant;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "className" | "children" | "href"
  > & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(
  props,
  ref
) {
  const classes = cn(
    base,
    variants[props.variant ?? "primary"][props.tone ?? "light"],
    props.className
  );

  if (typeof props.href === "string") {
    const { variant, tone, className, children, href, ...rest } = props;
    void variant;
    void tone;
    void className;

    if (isProtocolHref(href)) {
      return (
        <a
          href={href}
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={classes}
          {...rest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={classes}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  const { variant, tone, className, children, ...rest } = props;
  void variant;
  void tone;
  void className;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
});
