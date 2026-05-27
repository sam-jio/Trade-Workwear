import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ApplicationForm } from "@/components/trade-account/ApplicationForm";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "The Trade Account - Trade Workwear",
  description:
    "A better way for serious businesses to handle workwear. Set up once, ordered against forever, turned around in around 7 days.",
};

export default function TradeAccountPage() {
  return (
    <main>
      <Hero />
      <Pitch />
      <Tiers />
      <BeforeAfter />
      <Application />
      <SocialProof />
      <FAQ />
      <FinalCTA />
    </main>
  );
}

function Hero() {
  return (
    <section
      data-tone="dark"
      className="bg-ink mx-auto px-6 md:px-16 py-section angle-bottom"
    >
      <div className="mx-auto max-w-shell grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <h1 className="type-h1 text-paper">The Trade Account.</h1>
          <p className="type-body-lg text-bone mt-8">
            A better way for serious businesses to handle workwear. Set up
            once, ordered against forever, turned around in around 7 days.
            Built for the businesses that have outgrown the spreadsheet.
          </p>
          <div className="mt-12 flex flex-wrap gap-4">
            <Button variant="primary" href="#application">
              Apply for a Trade Account
            </Button>
            <Button variant="secondary" tone="dark" href="#tiers">
              See what&rsquo;s included
            </Button>
          </div>
        </div>
        <div className="relative aspect-[4/5] bg-surface rounded-lg overflow-hidden">
          <Image
            src="/imagery/Talent_Group_2024_02.jpg"
            alt="A team in branded hi-vis workwear on site"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}

function Pitch() {
  return (
    <section
      data-tone="light"
      className="bg-paper px-6 md:px-16 py-section"
    >
      <div className="mx-auto max-w-read">
        <SectionEyebrow tone="light">The pitch</SectionEyebrow>
        <h2 className="type-h2 text-ink mt-4">
          Most workwear suppliers treat every order like it&rsquo;s your first.
        </h2>
        <div className="mt-8 flex flex-col gap-6 type-body-lg text-charcoal">
          <p>
            You call. You re-explain the sizes. You re-confirm the branding.
            You get a quote. You wait. You chase. You get an invoice that
            doesn&rsquo;t match the PO. Two weeks later, the gear shows up -
            and you start again next month.
          </p>
          <p>
            A Trade Account is the alternative. We set your business up
            properly, once. Your uniform suite, your team, your sizing, your
            branding, your account terms, your delivery preferences - all
            locked in. From that point forward, ordering workwear takes
            minutes, not afternoons. Production runs at around 7 days, not
            three weeks. And there&rsquo;s a real person on the other end of
            the phone who knows your business by name.
          </p>
          <p className="text-ink">
            It&rsquo;s not a discount program. It&rsquo;s a different
            relationship.
          </p>
        </div>
      </div>
    </section>
  );
}

function Tiers() {
  return (
    <section
      id="tiers"
      data-tone="dark"
      className="bg-ink mx-auto px-6 md:px-16 py-section angle-both"
    >
      <div className="mx-auto max-w-shell">
        <SectionEyebrow tone="dark">The tiers</SectionEyebrow>
        <h2 className="type-h2 text-paper max-w-read mt-4">
          Two ways in, depending on how much workwear your business actually
          goes through.
        </h2>
        <p className="type-body-lg text-bone max-w-read mt-8">
          The base Trade Account is the front door for any serious business.
          Trade Account Plus is for the larger operations - usually $30k+ a
          year in spend - that need priority, fixed pricing, and a dedicated
          account manager.
        </p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <TierCard
            title="Trade Account"
            tagline="For businesses ordering at scale, regardless of size."
            features={[
              "Pre-built uniform suite, saved to your account",
              "Reorder in seconds, anytime",
              "7 day average turnaround, including decoration",
              "Consolidated monthly invoicing",
              "Net 30 payment terms on approved accounts",
              "A real human you can call",
            ]}
            eligibility="No spend threshold. Just a serious business behind it."
            ctaLabel="Apply now"
            ctaHref="#application"
          />
          <TierCard
            plus
            title="Trade Account Plus"
            tagline="For businesses requiring a more managed approach to uniforms across larger teams, multiple locations, or ongoing staff onboarding."
            body="Includes access to priority turnaround support when projects demand it."
            eligibility="$30k+ annual spend across workwear, decoration, print, or merchandise."
            ctaLabel="Apply for Trade Account Plus"
            ctaHref="#application-plus"
          />
        </div>
      </div>
    </section>
  );
}

function TierCard({
  title,
  tagline,
  features,
  featuresIntro,
  body,
  eligibility,
  ctaLabel,
  ctaHref,
  plus = false,
}: {
  title: string;
  tagline: string;
  features?: string[];
  featuresIntro?: string;
  body?: string;
  eligibility: string;
  ctaLabel: string;
  ctaHref: string;
  plus?: boolean;
}) {
  return (
    <div
      className={cn(
        "bg-surface rounded-lg p-8 flex flex-col",
        plus && "border border-accent"
      )}
    >
      <h3 className="type-h3 text-paper">{title}</h3>
      <p className="type-body text-bone mt-3">{tagline}</p>
      {body && <p className="type-body text-paper mt-8">{body}</p>}
      {featuresIntro && (
        <p className="type-body text-paper mt-8">{featuresIntro}</p>
      )}
      {features && features.length > 0 && (
        <ul
          className={cn(
            "flex flex-col gap-3 type-body text-bone",
            featuresIntro ? "mt-4" : "mt-8"
          )}
        >
          {features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <span aria-hidden className="text-bone select-none">
                -
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-8 pt-8 border-t border-steel flex-1 flex flex-col justify-end">
        <p className="type-stat-label text-bone">Eligibility</p>
        <p className="type-body text-paper mt-3">{eligibility}</p>
      </div>
      <div className="mt-8">
        <Button variant="primary" href={ctaHref}>
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}

function BeforeAfter() {
  const rows = [
    {
      title: "New starter onboarding.",
      before:
        "Chase sizes, email the rep, wait for a quote, approve it, wait for delivery, hand it over.",
      after:
        "Add them to the system in a minute. Their full uniform ships the same week.",
    },
    {
      title: "Quarterly reorders.",
      before:
        "An afternoon of spreadsheet work, three back-and-forth emails with the rep, a quote, a PO, and a four-week wait.",
      after: "Two clicks. Turned around in around 7 days.",
    },
    {
      title: "Multi-site coordination.",
      before:
        "A different conversation for every depot, every state, every cost centre.",
      after:
        "One account, multiple delivery addresses, separate billing lines, one invoice.",
    },
    {
      title: "Branded merchandise for a client event.",
      before: "Find another supplier, brief them, wait three weeks.",
      after: "Same account, same system, same week.",
    },
    {
      title: "Finance and accounts payable.",
      before:
        "Invoices that don't match POs, sporadic billing, payment terms that change with each order.",
      after:
        "Consolidated monthly invoicing, net 30, predictable cash flow.",
    },
  ];

  return (
    <section
      data-tone="light"
      className="bg-paper mx-auto px-6 md:px-16 py-section"
    >
      <div className="mx-auto max-w-shell">
        <SectionEyebrow tone="light">The change</SectionEyebrow>
        <h2 className="type-h2 text-ink max-w-read mt-4">
          Less time on workwear. Less mental load. Less waiting.
        </h2>
        <p className="type-body-lg text-charcoal max-w-read mt-8">
          A Trade Account changes the operational shape of how workwear works
          in your business. Here&rsquo;s the before-and-after, in plain terms.
        </p>

        <ul className="mt-16 flex flex-col">
          {rows.map((row, i) => (
            <li
              key={row.title}
              className={cn("py-8", i > 0 && "border-t border-concrete")}
            >
              <h3 className="type-h4 text-ink">{row.title}</h3>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
                <div>
                  <p className="type-stat-label text-slate">Before</p>
                  <p className="type-body text-charcoal mt-3">{row.before}</p>
                </div>
                <div>
                  <p className="type-stat-label text-slate">After</p>
                  <p className="type-body text-charcoal mt-3">{row.after}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Application() {
  return (
    <section
      id="application"
      data-tone="light"
      className="bg-paper px-6 md:px-16 py-section"
    >
      {/* Secondary anchor target - links to #application-plus land here too. The form auto-focuses the spend-range field instead of the business-name field when this hash is used. */}
      <span id="application-plus" aria-hidden className="sr-only" />
      <div className="mx-auto max-w-shell">
        <SectionEyebrow tone="light">The application</SectionEyebrow>
        <h2 className="type-h2 text-ink max-w-read mt-4">
          Light application. Qualification happens after.
        </h2>
        <p className="type-body-lg text-charcoal max-w-read mt-8">
          We&rsquo;ll ask for the basics upfront - business name, contact
          details, rough current spend, what industries you operate in. Once
          we&rsquo;ve reviewed it, an account manager will be in touch to talk
          through the right tier, run through your uniform requirements, and
          get you set up properly.
        </p>
        <p className="type-body-lg text-charcoal max-w-read mt-6">
          No long forms. No procurement gauntlet. The application takes about
          two minutes.
        </p>

        <div className="mt-16">
          <ApplicationForm />
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section
      data-tone="light"
      className="bg-paper mx-auto px-6 md:px-16 py-section"
    >
      <div className="mx-auto max-w-shell">
        <SectionEyebrow tone="light">Proof</SectionEyebrow>
        <h2 className="type-h2 text-ink max-w-read mt-4">
          Trusted by Australian businesses that order seriously.
        </h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* TODO: replace with real partner-level client quote - placeholder voice draft pending customer permission */}
          <Testimonial
            quote={"Workwear used to be the thing nobody owned. Now it owns itself - sizes, branding, addresses, all in the system. The procurement team got their afternoons back."}
            name="Eleanor Whitlam"
            role="Head of Operations"
            company="Westcourt Construction Group"
          />
          {/* TODO: replace with real partner-level client quote - placeholder voice draft pending customer permission */}
          <Testimonial
            quote={"They handle uniforms, kitchen aprons, branded glassware, and the gift packs we send to corporate clients. Same supplier, same invoice, same week. We’ve closed three other accounts since switching."}
            name="Daniel Ó Briain"
            role="Group Procurement Lead"
            company="Northbridge Hospitality Group"
          />
          {/* TODO: replace with real partner-level client quote - placeholder voice draft pending customer permission */}
          <Testimonial
            quote={"The previous supplier had us on a different rep every quarter. This one knows our depots by name, knows which sites order which sizes, and flags when stock is running low before we have to ask."}
            name="Anika Patel"
            role="National Operations Manager"
            company="Murray Logistics"
          />
        </div>

        <div className="mt-24 grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-6">
          {/* Customer logo strip: 6 partner-level client logos, greyscale, equal sizing, ~3:1 aspect ratio per cell */}
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-[3/1] bg-stone/5 rounded-md" />
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial({
  quote,
  name,
  role,
  company,
}: {
  quote: string;
  name: string;
  role: string;
  company: string;
}) {
  return (
    <figure className="flex flex-col gap-6">
      <blockquote className="type-body-lg text-ink">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="type-caption text-slate">
        {name}, {role}, {company}
      </figcaption>
    </figure>
  );
}

function FAQ() {
  const items = [
    {
      q: "Is there a contract or lock-in?",
      a: "No. You can place orders, pause, or close your account anytime. A Trade Account is a tool, not a tie-down.",
    },
    {
      q: "Do I have to hit a minimum spend?",
      a: "The standard Trade Account has no threshold. Trade Account Plus is for businesses doing $30k+ per year.",
    },
    {
      q: "What if my spend grows over time?",
      a: "We’ll move you to Trade Account Plus as soon as you qualify. No forms, no re-application - your account manager will flag it.",
    },
    {
      q: "Can I still buy individual items through the shop?",
      a: "Yes. The shop is open to everyone. A Trade Account just makes ordering at scale dramatically easier.",
    },
    {
      q: "Who handles the production?",
      a: "We do. Workwear, embroidery, screen printing, traditional print, and merchandise are all produced in our ACT facility. That’s why we can move at around 7 days when most suppliers quote 2–4 weeks.",
    },
    {
      q: "Where do you deliver?",
      a: "Australia-wide. Around 7 day average turnaround on decorated orders.",
    },
  ];

  return (
    <section
      data-tone="light"
      className="bg-paper mx-auto px-6 md:px-16 py-section"
    >
      <div className="mx-auto max-w-shell">
        <SectionEyebrow tone="light">Quick answers</SectionEyebrow>
        <h2 className="type-h2 text-ink max-w-read mt-4">Quick questions.</h2>

        <ul className="mt-16 flex flex-col gap-4 max-w-read">
          {items.map((item) => (
            <li
              key={item.q}
              className="border border-concrete rounded-lg p-8 bg-paper"
            >
              <h3 className="type-h4 text-ink">{item.q}</h3>
              <p className="type-body text-charcoal mt-4">{item.a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section
      data-tone="dark"
      className="bg-ink mx-auto px-6 md:px-16 py-section angle-top"
    >
      <div className="mx-auto max-w-read text-center">
        <h2 className="type-h2 text-paper">
          Stop ordering workwear the hard way.
        </h2>
        <p className="type-body-lg text-bone mt-8">
          Apply for a Trade Account. We&rsquo;ll have you set up properly in a
          week.
        </p>
        <div className="mt-12 flex flex-wrap gap-4 justify-center">
          <Button variant="primary" href="#application">
            Apply now
          </Button>
          <Button variant="secondary" tone="dark" href="/get-in-touch">
            Talk to an account manager
          </Button>
        </div>
      </div>
    </section>
  );
}
