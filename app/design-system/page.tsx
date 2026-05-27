import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { StatBlock } from "@/components/ui/StatBlock";

export const metadata = {
  title: "Design system - Trade Workwear",
  robots: { index: false, follow: false },
};

export default function DesignSystemPage() {
  return (
    <main className="mx-auto max-w-shell px-6 md:px-16 py-section">
      <header className="mb-16 md:mb-24">
        <p className="type-caption text-slate">Internal - visual QA · v2</p>
        <h1 className="type-h1 text-ink mt-2">Design system</h1>
        <p className="type-body-lg text-slate mt-6 max-w-read">
          Living reference for the type scale, colour, components, and forms.
          Source of truth is CLAUDE.md section 4 (v2 modern industrial).
        </p>
      </header>

      <section className="mb-16 md:mb-24">
        <p className="type-caption text-slate">01 - Type scale</p>
        <h2 className="type-h2 text-ink mt-2 mb-12">Type</h2>

        <div className="flex flex-col gap-12">
          <Specimen label="Hero (homepage only) - Inter Tight clamp 64–88px, 500, tracking -0.04em">
            <p className="type-hero text-ink">Workwear. Solved.</p>
          </Specimen>

          <Specimen label="H1 - Inter Tight 48px, 500, tracking -0.03em">
            <h3 className="type-h1 text-ink">The Trade Account.</h3>
          </Specimen>

          <Specimen label="H2 - Inter Tight 36px, 500, tracking -0.03em">
            <h3 className="type-h2 text-ink">
              Built for the person who actually places the order.
            </h3>
          </Specimen>

          <Specimen label="H3 - Inter Tight 24px, 500, tracking -0.02em">
            <h3 className="type-h3 text-ink">Set up once. Order in seconds.</h3>
          </Specimen>

          <Specimen label="H4 - Inter Tight 18px, 500, tracking -0.01em">
            <h3 className="type-h4 text-ink">
              Step 01 - Build your uniform suite, once.
            </h3>
          </Specimen>

          <Specimen label="Body large - Inter 18px, 400, line-height 1.6">
            <p className="type-body-lg text-charcoal max-w-read">
              Built for businesses that have outgrown the spreadsheet. 7 day
              turnaround including decoration. Most suppliers take a month.
            </p>
          </Specimen>

          <Specimen label="Body - Inter 16px, 400, line-height 1.65">
            <p className="type-body text-charcoal max-w-read">
              We do the heavy lifting. Garments, decoration, sizing, branding,
              sign-off - all sorted upfront with your account manager. You end
              up with a complete uniform suite locked into the system, ready to
              order against forever.
            </p>
          </Specimen>

          <Specimen label="Body small - Inter 14px, 400">
            <p className="type-body-sm text-slate max-w-read">
              We&rsquo;ll review your application within one business day. If
              it&rsquo;s a fit, an account manager will call to walk through
              next steps.
            </p>
          </Specimen>

          <Specimen label="Caption - JetBrains Mono 13px, 400, tracking 0.02em">
            <p className="type-caption text-slate">
              Section 04 - Speed proof
            </p>
          </Specimen>

          <Specimen label="Eyebrow - JetBrains Mono 12px, 400, tracking 0.02em">
            <SectionEyebrow tone="light">The system</SectionEyebrow>
          </Specimen>

          <Specimen label="Stat label - JetBrains Mono 13px, 400, tracking 0.02em">
            <p className="type-stat-label text-slate">Day average turnaround</p>
          </Specimen>

          <Specimen label="System mono - JetBrains Mono 14px, 400">
            <p className="type-mono text-slate">Order #TW-2026-04891</p>
          </Specimen>
        </div>
      </section>

      <section className="mb-16 md:mb-24">
        <p className="type-caption text-slate">02 - Colour</p>
        <h2 className="type-h2 text-ink mt-2 mb-12">Colour</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Swatch name="Ink" hex="#0A0A0A" className="bg-ink text-paper" />
          <Swatch
            name="Surface"
            hex="#171717"
            className="bg-surface text-paper"
          />
          <Swatch
            name="Steel (border on dark)"
            hex="#2A2A2A"
            className="bg-steel text-paper"
          />
          <Swatch
            name="Charcoal (body on light)"
            hex="#1F1F1F"
            className="bg-charcoal text-paper"
          />
          <Swatch
            name="Slate (secondary on light)"
            hex="#4A4A4A"
            className="bg-slate text-paper"
          />
          <Swatch
            name="Bone (secondary on dark)"
            hex="#8A8580"
            className="bg-bone text-ink"
          />
          <Swatch
            name="Stone (placeholders)"
            hex="#1A1A1A"
            className="bg-stone text-paper"
          />
          <Swatch
            name="Concrete"
            hex="#E5E5E0"
            className="bg-concrete text-ink"
          />
          <Swatch
            name="Paper"
            hex="#FAFAF7"
            className="bg-paper text-ink border border-concrete"
          />
          <Swatch
            name="Accent"
            hex="#FF5A1F"
            className="bg-accent text-ink"
          />
          <Swatch
            name="Success"
            hex="#2EAF65"
            className="bg-success text-ink"
          />
          <Swatch
            name="Warning"
            hex="#E89020"
            className="bg-warning text-ink"
          />
          <Swatch name="Error" hex="#E14B4B" className="bg-error text-paper" />
        </div>
      </section>

      <section className="mb-16 md:mb-24">
        <p className="type-caption text-slate">03 - Eyebrows</p>
        <h2 className="type-h2 text-ink mt-2 mb-12">Section eyebrows</h2>

        <div className="flex flex-col gap-8">
          <Specimen label="Light tone - Slate, used on Paper sections">
            <div>
              <SectionEyebrow tone="light">The system</SectionEyebrow>
              <h3 className="type-h2 text-ink mt-4">
                Built for the person who actually places the order.
              </h3>
            </div>
          </Specimen>
          <Specimen label="Dark tone - Bone, used on Ink sections">
            <div className="bg-ink rounded-lg p-8">
              <SectionEyebrow tone="dark">The speed</SectionEyebrow>
              <h3 className="type-h2 text-paper mt-4">
                The fastest production house in the ACT.
              </h3>
            </div>
          </Specimen>
        </div>
      </section>

      <section className="mb-16 md:mb-24">
        <p className="type-caption text-slate">04 - Buttons</p>
        <h2 className="type-h2 text-ink mt-2 mb-12">Buttons</h2>

        <div className="flex flex-col gap-12">
          <Specimen label="Primary - Accent fill, Ink text, 48px h, 28px px, 6px radius">
            <div className="flex flex-wrap gap-6">
              <Button variant="primary">Set up your team</Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
            </div>
          </Specimen>
          <Specimen label="Secondary on light - Charcoal border + text, hover → Ink border">
            <div className="flex flex-wrap gap-6">
              <Button variant="secondary" tone="light">
                See how it works
              </Button>
              <Button variant="secondary" tone="light" disabled>
                Disabled
              </Button>
            </div>
          </Specimen>
          <Specimen label="Secondary on dark - Bone border + Paper text, hover → Paper border">
            <div className="bg-ink rounded-lg p-8 flex flex-wrap gap-6">
              <Button variant="primary">Set up your team</Button>
              <Button variant="secondary" tone="dark">
                See how it works
              </Button>
            </div>
          </Specimen>
          <Specimen label="Button rendered as link (href prop)">
            <Button variant="primary" href="/design-system">
              Browse the catalogue
            </Button>
          </Specimen>
        </div>
      </section>

      <section className="mb-16 md:mb-24">
        <p className="type-caption text-slate">05 - Stat block</p>
        <h2 className="type-h2 text-ink mt-2 mb-12">Stat block</h2>

        <div className="flex flex-col gap-16">
          <Specimen label="Size: lg, light - clamp 96–144px (hero moments on Paper)">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <StatBlock
                size="lg"
                tone="light"
                value="7"
                label="Day average turnaround"
              />
              <StatBlock
                size="lg"
                tone="light"
                value="2–4 weeks"
                label="What most suppliers quote"
                divider
              />
            </div>
          </Specimen>
          <Specimen label="Size: md, dark - clamp 56–96px (4-up rows on Ink)">
            <div className="bg-ink rounded-lg p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatBlock
                size="md"
                tone="dark"
                value="7"
                label="Day average turnaround"
                divider
              />
              <StatBlock
                size="md"
                tone="dark"
                value="2–4 weeks"
                label="What most suppliers quote"
                divider
              />
              <StatBlock
                size="md"
                tone="dark"
                value="In-house"
                label="Every decoration"
                divider
              />
              <StatBlock
                size="md"
                tone="dark"
                value="Same day"
                label="Dispatch on stock"
                divider
              />
            </div>
          </Specimen>
          <Specimen label="Size: sm, dark - fixed 56px (inline within prose on Ink)">
            <div className="bg-ink rounded-lg p-8">
              <StatBlock
                size="sm"
                tone="dark"
                value="7"
                label="Day average turnaround"
              />
            </div>
          </Specimen>
        </div>
      </section>

      <section className="mb-16 md:mb-24">
        <p className="type-caption text-slate">06 - Form field</p>
        <h2 className="type-h2 text-ink mt-2 mb-12">Form field</h2>

        <div className="flex flex-col gap-16">
          <Specimen label="Light tone (default) - Paper bg, Concrete border, Charcoal text">
            <div className="max-w-read flex flex-col gap-12">
              <Field name="business" label="Business name" tone="light" />
              <Field
                name="email"
                label="Email"
                type="email"
                tone="light"
                defaultValue="ops@example.com.au"
              />
              <Field
                name="phone"
                label="Phone (optional)"
                tone="light"
                helper="We&rsquo;ll only call if something needs clarifying."
              />
              <Field
                name="email-error"
                label="Email"
                type="email"
                tone="light"
                defaultValue="not-an-email"
                error="That doesn&rsquo;t look like an email address."
              />
              <Field
                name="need-light"
                label="What do you need?"
                tone="light"
                as="textarea"
                rows={4}
              />
            </div>
          </Specimen>
          <Specimen label="Dark tone - Surface bg, Steel border, Paper text">
            <div className="bg-ink rounded-lg p-8 max-w-read flex flex-col gap-12">
              <Field name="business-dark" label="Business name" tone="dark" />
              <Field
                name="email-dark"
                label="Email"
                type="email"
                tone="dark"
                defaultValue="ops@example.com.au"
              />
              <Field
                name="need-dark"
                label="What do you need?"
                tone="dark"
                as="textarea"
                rows={4}
              />
            </div>
          </Specimen>
        </div>
      </section>

      <section>
        <p className="type-caption text-slate">07 - Spacing</p>
        <h2 className="type-h2 text-ink mt-2 mb-12">Spacing</h2>
        <p className="type-body text-slate max-w-read mb-12">
          Every layout value is a multiple of 8px. Tight 16, standard 24, loose
          48, subsection 80. Section padding 120 desktop, 80 mobile (up from
          v1&rsquo;s 96/64). Content shell 1200, reading width 680.
        </p>
        <div className="flex flex-col gap-6">
          {[
            { label: "8px (gap-2)", w: "w-2" },
            { label: "16px (gap-4) - tight", w: "w-4" },
            { label: "24px (gap-6) - standard", w: "w-6" },
            { label: "48px (gap-12) - loose", w: "w-12" },
            { label: "80px (gap-20) - subsection / section mobile", w: "w-20" },
            { label: "120px (py-section md) - section desktop", w: "w-[120px]" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-6">
              <div className={`${s.w} h-2 bg-ink`} />
              <span className="type-body-sm text-slate">{s.label}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function Specimen({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-t border-concrete pt-6">
      <p className="type-caption text-slate">{label}</p>
      {children}
    </div>
  );
}

function Swatch({
  name,
  hex,
  className,
}: {
  name: string;
  hex: string;
  className: string;
}) {
  return (
    <div className={`${className} rounded-lg p-6 flex flex-col gap-1`}>
      <span className="type-body font-medium">{name}</span>
      <span className="type-mono">{hex}</span>
    </div>
  );
}
