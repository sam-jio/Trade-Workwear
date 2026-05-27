import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { IntentSection } from "@/components/get-in-touch/IntentSection";

export const metadata: Metadata = {
  title: "Get in touch - Trade Workwear",
  description:
    "Talk to us about a Trade Account, get a quote, or just say hi. We'll come back to you within one business day.",
};

export default function GetInTouchPage() {
  return (
    <main>
      <Hero />
      <IntentSection />
      <DirectContact />
      <Location />
      <FinalNudge />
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
          <h1 className="type-h1 text-paper">Get in touch.</h1>
          <p className="type-body-lg text-bone mt-6">
            Whether you&rsquo;re sizing up a Trade Account, after a quote on a
            one-off order, or just want to talk through what your business
            needs - we&rsquo;ll have someone useful on the line.
          </p>
        </div>
        <div className="relative aspect-[4/5] bg-surface rounded-lg overflow-hidden">
          <Image
            src="/imagery/Talent_Group_2024_03.jpg"
            alt="Trade Workwear team in branded uniforms"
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

function DirectContact() {
  return (
    <section className="mx-auto max-w-shell px-6 md:px-16 py-section border-t border-concrete">
      <SectionEyebrow tone="light">Direct contact</SectionEyebrow>
      <h2 className="type-h2 text-ink max-w-read mt-4">
        Prefer to skip the form?
      </h2>
      <p className="type-body-lg text-slate max-w-read mt-6">
        Call us. Email us. We&rsquo;re a real business with real people
        answering.
      </p>
      <div className="mt-12 flex flex-col gap-3 type-body-lg">
        <p>
          <span className="text-slate">Phone</span>{" "}
          <a
            href="tel:+61261891275"
            className="text-charcoal underline-offset-[6px] decoration-1 hover:underline"
          >
            (02) 6189 1275
          </a>
        </p>
        <p>
          <span className="text-slate">Email</span>{" "}
          <a
            href="mailto:hello@tradeworkwear.com.au"
            className="text-charcoal underline-offset-[6px] decoration-1 hover:underline"
          >
            hello@tradeworkwear.com.au
          </a>
        </p>
        <p>
          <span className="text-slate">Hours</span>{" "}
          <span className="text-charcoal">
            Monday to Friday, 8am–5pm AEST
          </span>
        </p>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section className="mx-auto max-w-shell px-6 md:px-16 py-section border-t border-concrete">
      <SectionEyebrow tone="light">How we operate</SectionEyebrow>
      <h2 className="type-h2 text-ink max-w-read mt-4">
        Online-first. Operations in Canberra.
      </h2>
      <div className="mt-6 max-w-read flex flex-col gap-4 type-body-lg text-slate">
        <p>
          Trade Workwear operates as an online-first business with production
          and operations based in Canberra. We do not operate public retail
          stores or customer showrooms.
        </p>
        <p>
          This allows us to focus entirely on streamlined production,
          fulfilment, and account-based service for businesses Australia-wide.
        </p>
      </div>
    </section>
  );
}

function FinalNudge() {
  return (
    <section
      data-tone="dark"
      className="bg-ink mx-auto px-6 md:px-16 py-section angle-top"
    >
      <div className="mx-auto max-w-shell">
        <h2 className="type-h2 text-paper max-w-read">
          Not sure where to start?
        </h2>
        <p className="type-body-lg text-bone max-w-read mt-6">
          Just send something through. We&rsquo;ll figure out the right person
          to put on it.
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <Button variant="primary" href="#intent">
            Send a message
          </Button>
          <Button variant="secondary" tone="dark" href="tel:+61261891275">
            Call (02) 6189 1275
          </Button>
        </div>
      </div>
    </section>
  );
}
