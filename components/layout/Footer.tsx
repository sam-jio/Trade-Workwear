import Link from "next/link";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "Browse all", href: "/shop/browse-all" },
      { label: "Workwear", href: "/shop/workwear" },
      { label: "Hi-vis", href: "/shop/hi-vis" },
      { label: "Eco friendly", href: "/shop/eco-friendly" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Login", href: "/account/login" },
      { label: "Reorder", href: "/account/reorder" },
      { label: "Order history", href: "/account/orders" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Trade Account", href: "/trade-account" },
      { label: "Get in touch", href: "/get-in-touch" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Privacy", href: "/legal/privacy" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-paper border-t border-concrete">
      <div className="mx-auto max-w-shell px-6 md:px-16 py-section">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="type-caption text-slate mb-6">{col.title}</p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="type-body text-charcoal underline-offset-[6px] decoration-1 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="type-caption text-slate mb-6">Contact</p>
            <ul className="flex flex-col gap-3 type-body">
              <li>
                <a
                  href="tel:+61261891275"
                  className="text-charcoal underline-offset-[6px] decoration-1 hover:underline"
                >
                  (02) 6189 1275
                </a>
              </li>
              <li>
                {/* TODO: confirm hello@tradeworkwear.com.au is set up and monitored before launch. */}
                <a
                  href="mailto:hello@tradeworkwear.com.au"
                  className="text-charcoal underline-offset-[6px] decoration-1 hover:underline"
                >
                  hello@tradeworkwear.com.au
                </a>
              </li>
              <li className="text-slate">Mon–Fri, 8am–5pm AEST</li>
              {/* TODO: confirm street address before launch. */}
              <li className="text-slate">Canberra, ACT</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-concrete flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <span className="type-body-sm font-medium text-ink">
            Trade Workwear
          </span>
          <p className="type-body-sm text-slate">
            © 2026 Trade Workwear. <em>Workwear. Solved.</em>
          </p>
        </div>
      </div>
    </footer>
  );
}
