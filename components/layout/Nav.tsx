"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/shop", label: "Shop" },
  { href: "/trade-account", label: "Trade Account" },
  { href: "/get-in-touch", label: "Get in Touch" },
];

/*
  Nav is a static Charcoal frame across every route. The scroll-aware tone-matching
  from earlier v2 versions was removed - modern industrial reference brands (Linear,
  Vercel, Stripe) all run static dark navs as a permanent brand frame, and the
  crossfade between sections only fired on two routes, so the cost in visual weight
  on the other three was higher than the gain.
*/

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 bg-ink">
      <nav className="mx-auto max-w-shell px-6 md:px-16 h-[60px] md:h-[72px] flex items-center justify-between">
        <Link
          href="/"
          aria-label="Trade Workwear - home"
          className="flex items-center"
        >
          <Image
            src="/trade_workwear_logo.png"
            alt="Trade Workwear"
            width={250}
            height={58}
            className="h-7 md:h-9 w-auto translate-y-1"
            priority
          />
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {items.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "type-body text-paper underline-offset-[6px] decoration-1 transition-opacity duration-200",
                    active
                      ? "underline decoration-accent"
                      : "hover:opacity-70"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span className="block w-6 h-px bg-paper" />
          <span className="block w-6 h-px bg-paper" />
          <span className="block w-6 h-px bg-paper" />
        </button>
      </nav>

      {open && (
        <div className="md:hidden fixed inset-0 bg-ink z-50 flex flex-col">
          <div className="h-[60px] px-6 flex items-center justify-between border-b border-steel">
            <Link
              href="/"
              aria-label="Trade Workwear - home"
              className="flex items-center"
              onClick={() => setOpen(false)}
            >
              <Image
                src="/trade_workwear_logo.png"
                alt="Trade Workwear"
                width={250}
                height={58}
                className="h-7 w-auto translate-y-1"
              />
            </Link>
            <button
              type="button"
              className="p-2 -mr-2 type-h3 leading-none text-paper"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>
          <ul className="flex-1 flex flex-col px-6 py-12 gap-6">
            {items.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "type-h2 text-paper underline-offset-[6px] decoration-1",
                      active && "underline decoration-accent"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
