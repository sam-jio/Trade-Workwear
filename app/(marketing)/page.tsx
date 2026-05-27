import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { StatBlock } from "@/components/ui/StatBlock";

export const metadata: Metadata = {
  title: "Trade Workwear - Workwear. Solved.",
  description:
    "Uniform management without the usual headaches. Trade Workwear helps businesses simplify ordering, reordering, production, and distribution of uniforms through streamlined Trade Accounts built for growing teams.",
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustedBy />
      <NameTheOldWay />
      <HowItWorks />
      <SpeedProof />
      <BuiltForOrderer />
      <ProductRange />
      <OurBrands />
      <SocialProof />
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
          <h1 className="type-hero text-paper">
            Workwear.
            <span className="block font-medium">Solved.</span>
          </h1>
          <p className="type-body-lg text-bone mt-8 max-w-read">
            Uniform management without the usual headaches. Trade Workwear
            helps businesses simplify ordering, reordering, production, and
            distribution of uniforms through streamlined Trade Accounts built
            for growing teams.
          </p>
          <div className="mt-12 flex flex-wrap gap-4">
            <Button variant="primary" href="/trade-account">
              Apply for a Trade Account
            </Button>
            <Button variant="secondary" tone="dark" href="#how-it-works">
              How it works
            </Button>
          </div>
        </div>
        {/*
          Hero photography: two workers in hi-vis workwear walking across a construction site.
          Save the source file to public/hero.jpg before deploy - the Image below references that path.
          Aspect ratio: 16:10. Dimensions: ~960×600 at desktop content width.
        */}
        <div className="relative aspect-[16/10] bg-surface rounded-lg overflow-hidden">
          <Image
            src="/hero-home.png"
            alt="Two workers in hi-vis workwear walking across a construction site"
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

const productGridImages = [
  { src: "/imagery/ZH300/ZH300_Product_Orange_Charcoal_01.jpg", alt: "Hi-vis polo, orange and charcoal" },
  { src: "/imagery/ZH300/ZH300_Product_Yellow_Navy_01.jpg", alt: "Hi-vis polo, yellow and navy" },
  { src: "/imagery/ZH300/ZH300_Product_Orange_Navy_01.jpg", alt: "Hi-vis polo, orange and navy" },
  { src: "/imagery/ZH300/ZH300_Product_Yellow_Charcoal_01.jpg", alt: "Hi-vis polo, yellow and charcoal" },
  { src: "/imagery/ZW124/ZW124_Product_Orange_Navy_01.jpg", alt: "Long-sleeve hi-vis, orange and navy" },
  { src: "/imagery/ZW124/ZW124_Product_Yellow_Navy_01.jpg", alt: "Long-sleeve hi-vis, yellow and navy" },
  { src: "/imagery/ZH300/ZH300_Product_Orange_Charcoal_02.jpg", alt: "Hi-vis polo detail, orange and charcoal" },
  { src: "/imagery/ZH300/ZH300_Product_Yellow_Navy_02.jpg", alt: "Hi-vis polo detail, yellow and navy" },
];

const trustedLogos = [
  { src: "/company-logos/startrack77.png", alt: "StarTrack" },
  { src: "/company-logos/mss77.png", alt: "MSS Security" },
  { src: "/company-logos/roadmaster77.png", alt: "Roadmaster" },
  { src: "/company-logos/workfast77.png", alt: "Workfast" },
  { src: "/company-logos/certis77.png", alt: "Certis Security" },
  { src: "/company-logos/arc.png", alt: "Aurora Arc Wind" },
];

function TrustedBy() {
  return (
    <section
      data-tone="light"
      className="bg-paper px-6 md:px-16 pt-10 pb-0 md:pt-12 md:pb-0"
    >
      <div className="mx-auto max-w-shell flex flex-col items-center gap-12">
        <p className="font-mono text-lg tracking-[0.02em] leading-tight text-slate">
          Trusted by
        </p>
        <ul className="w-full grid grid-cols-3 md:grid-cols-6 gap-10 md:gap-14 items-center">
          {trustedLogos.map((logo) => (
            <li key={logo.src} className="flex items-center justify-center">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={1383}
                height={650}
                className="w-full h-auto max-h-20 md:max-h-24 object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function NameTheOldWay() {
  return (
    <section
      data-tone="light"
      className="bg-paper px-6 md:px-16 py-section"
    >
      <div className="mx-auto max-w-read">
        <SectionEyebrow tone="light">The problem</SectionEyebrow>
        <h2 className="type-h2 text-ink mt-4">
          Ordering workwear shouldn&rsquo;t be a job.
        </h2>
        <div className="mt-8 flex flex-col gap-6 type-body-lg text-charcoal">
          <p>
            But for most Australian businesses, it is. Phone calls to a rep
            who&rsquo;s on another call. Spreadsheets with everyone&rsquo;s
            sizes that nobody updates. PDF order forms emailed back and forth.
            Reorders treated like a brand new transaction every single time. A
            two-to-four week wait because the embroidery is outsourced, the
            print is outsourced, and somewhere along the line a job got lost.
          </p>
          <p>
            It works. It&rsquo;s how it&rsquo;s always worked. But it costs you
            an afternoon every month, three weeks of lead time, and somehow
            there&rsquo;s always one person still waiting on their pants.
          </p>
          <p className="text-ink">We thought it was worth fixing.</p>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      data-tone="dark"
      className="bg-ink mx-auto px-6 md:px-16 py-section angle-both"
    >
      <div className="mx-auto max-w-shell">
        <SectionEyebrow tone="dark">How it works</SectionEyebrow>
        <h2 className="type-h2 text-paper max-w-read mt-4">
          Set up once. Order in seconds. Out the door fast.
        </h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <Step
            number="01"
            title="Build your uniform suite, once."
            body="We do the heavy lifting. Garments, decoration, sizing, branding, sign-off - all sorted upfront with your account manager. You end up with a complete uniform suite locked into the system, ready to order against forever."
          />
          <Step
            number="02"
            title="Order and reorder in seconds."
            body="Need 12 more polos for the Brisbane crew? Two clicks. The system knows the sizes, the branding, the delivery address, and the account it goes against. New starter? Add them in a minute and their full uniform is ready to ship."
          />
          <Step
            number="03"
            title="Predictable production time."
            body="7 day average turnaround, approved order to completion - including embroidery, print, and every other decoration."
            stat={{
              value: "7",
              label: "Day average turnaround",
            }}
          />
        </div>

        <div className="mt-16">
          <Button variant="secondary" tone="dark" href="#speed-proof">
            See how it works
          </Button>
        </div>
      </div>
    </section>
  );
}

function SpeedProof() {
  return (
    <section
      id="speed-proof"
      data-tone="light"
      className="bg-paper mx-auto px-6 md:px-16 py-section"
    >
      <div className="mx-auto max-w-shell">
        <SectionEyebrow tone="light">The speed</SectionEyebrow>
        <h2 className="type-h2 text-ink max-w-read mt-4">
          Most workwear suppliers outsource their decoration. We don&rsquo;t.
        </h2>
        <div className="mt-8 max-w-read flex flex-col gap-6 type-body-lg text-charcoal">
          <p>
            That&rsquo;s the whole reason we&rsquo;re faster. Workwear,
            embroidery, screen printing, traditional print, and merchandise all
            happen in our ACT facility, under one roof. No third-party
            embroiderers waiting in a queue. No &ldquo;we&rsquo;ll get a quote
            from our supplier.&rdquo; No two-week lead time just to add a logo.
          </p>
          <p>
            When you own the decoration, you can move at 7 days. When you
            outsource it, you quote 2–4 weeks. Most workwear suppliers
            outsource it.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          <StatBlock
            size="md"
            tone="light"
            divider
            value="7"
            label="Day average turnaround"
          />
          <StatBlock
            size="md"
            tone="light"
            divider
            value="2–4 weeks"
            label="What most suppliers quote"
          />
          <StatBlock
            size="md"
            tone="light"
            divider
            value="In-house"
            label="Embroidery and printing on every garment"
          />
          <StatBlock
            size="md"
            tone="light"
            divider
            value="Australia-wide"
            label="Delivery on every order"
          />
        </div>

        <div className="mt-32">
          <h3 className="type-h3 text-ink max-w-read">Beyond uniforms.</h3>
          <p className="type-body-lg text-charcoal mt-6 max-w-read">
            Trade Account customers may also benefit from access to additional
            branded support across the broader Hello Co. group, including
            signage, promotional products, print, and branded materials.
          </p>
        </div>
      </div>
    </section>
  );
}

function Step({
  number,
  title,
  body,
  stat,
}: {
  number: string;
  title: string;
  body: string;
  stat?: { value: string; label: string };
}) {
  return (
    <div className="flex flex-col">
      <span className="type-mono text-bone">{number}</span>
      <h3 className="type-h3 text-paper mt-3">{title}</h3>
      {stat && (
        <div className="mt-8">
          <StatBlock
            size="sm"
            tone="dark"
            value={stat.value}
            label={stat.label}
          />
        </div>
      )}
      <p className="type-body text-bone mt-6">{body}</p>
    </div>
  );
}

const tradeAccountBenefits = [
  {
    title: "Dedicated reordering page.",
    body: "A simple page built specifically for your business so approved uniforms can be reordered in seconds.",
  },
  {
    title: "Consistent branding.",
    body: "Approved garments, logos, and print setups stored and ready to go.",
  },
  {
    title: "Faster repeat ordering.",
    body: "No re-explaining jobs. No re-uploading logos. No starting from scratch every time.",
  },
  {
    title: "Built for growing teams.",
    body: "Simple uniform management as your business grows and changes.",
  },
];

function BuiltForOrderer() {
  return (
    <section
      data-tone="dark"
      className="bg-ink mx-auto px-6 md:px-16 py-section angle-both"
    >
      <div className="mx-auto max-w-shell">
        <SectionEyebrow tone="dark">The account</SectionEyebrow>
        <h2 className="type-h2 text-paper max-w-read mt-4">
          Built around Trade Accounts.
        </h2>
        <div className="mt-8 max-w-read flex flex-col gap-6 type-body-lg text-bone">
          <p>
            Anyone can order uniforms. But Trade Accounts are designed for
            businesses that need a simpler and more reliable way to manage
            workwear long term.
          </p>
          <p>
            From onboarding new staff to repeat ordering and distribution,
            Trade Workwear helps remove the usual headaches from uniforms.
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {tradeAccountBenefits.map((benefit) => (
            <li key={benefit.title} className="flex flex-col gap-3">
              <span className="type-h4 text-paper">{benefit.title}</span>
              <span className="type-body text-bone">{benefit.body}</span>
            </li>
          ))}
        </ul>

        <div className="mt-16 relative aspect-[16/9] bg-surface rounded-lg overflow-hidden">
          <Image
            src="/imagery/Talent_Group_2024_01.jpg"
            alt="Trade Workwear team in branded uniforms on site"
            fill
            sizes="(min-width: 768px) 75rem, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function ProductRange() {
  return (
    <section
      data-tone="light"
      className="bg-paper mx-auto px-6 md:px-16 py-section"
    >
      <div className="mx-auto max-w-shell">
        <SectionEyebrow tone="light">The product</SectionEyebrow>
        <h2 className="type-h2 text-ink max-w-read mt-4">
          The product side is sorted, too.
        </h2>
        <div className="mt-8 max-w-read flex flex-col gap-6 type-body-lg text-charcoal">
          <p>
            Hi-vis, workwear, corporate, hospitality, safety, branded.
            Everything you&rsquo;d expect from a serious workwear company, at
            the prices you&rsquo;d expect, in the quality you&rsquo;d expect.
          </p>
          <p>
            We won&rsquo;t oversell it. Quality, range, and price are a
            given. The reason you&rsquo;ll switch to Trade Workwear is
            everything else.
          </p>
        </div>

        <div className="mt-12">
          <Button variant="secondary" tone="light" href="/shop">
            Browse the catalogue
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {productGridImages.map((img) => (
            <div
              key={img.src}
              className="relative aspect-square bg-stone/5 rounded-lg overflow-hidden"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ourBrands = [
  {
    logo: "/suppliers/ascolour77.png",
    name: "AS Colour",
    description:
      "Premium blanks built for branding. Tees, polos, and outerwear with clean cuts, consistent sizing, and ethical production - the default when a brief calls for considered uniform basics.",
  },
  {
    logo: "/suppliers/biz77.png",
    name: "Biz Collection",
    description:
      "The corporate-uniform staple. Polos, business shirts, and softshell jackets engineered for office-floor wear with responsible sourcing as standard.",
  },
  {
    logo: "/suppliers/jbs77.png",
    name: "JB's Wear",
    description:
      "The broadest workwear range in the country. Hi-vis, drill, fleece, polos, accessories - JB's covers everyday crew needs at price points that scale to teams of any size.",
  },
  {
    logo: "/suppliers/syzmik77.png",
    name: "Syzmik",
    description:
      "Modern workwear that holds up in field conditions. Well-fitted hi-vis, drill, and stretch garments built for crews that need protection without sacrificing fit.",
  },
  {
    logo: "/suppliers/ap77.png",
    name: "Aussie Pacific",
    description:
      "Cut for fit, built for embroidery. AP has been the workhorse of branded team kits for over two decades - durable construction, consistent sizing, and proper men's and women's cuts.",
  },
  {
    logo: "/suppliers/flexfit77.png",
    name: "Flexfit",
    description:
      "The cap brand procurement teams already know. Stretch-fit and snapback designs that have been the benchmark for branded headwear for two decades, now with sustainable fabrics through the range.",
  },
];

function OurBrands() {
  return (
    <section
      data-tone="light"
      className="bg-paper mx-auto px-6 md:px-16 pt-12 md:pt-16 pb-20 md:pb-[7.5rem]"
    >
      <div className="mx-auto max-w-shell">
        <SectionEyebrow tone="light">Our brands</SectionEyebrow>
        <h2 className="type-h2 text-ink max-w-read mt-4">
          Brands we partner with.
        </h2>
        <p className="type-body-lg text-charcoal max-w-read mt-8">
          A sample of the manufacturers behind our range - not the full list,
          but the names you&rsquo;ll see most often across workwear, corporate,
          headwear, and merchandise. After something else? Send us a message -
          we partner with most major Australian apparel suppliers.
        </p>

        <ul className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ourBrands.map((brand) => (
            <li
              key={brand.name}
              className="border border-concrete rounded-lg p-8 flex flex-col gap-6 bg-paper"
            >
              <div className="h-12 flex items-center">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={1383}
                  height={650}
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <h3 className="type-h4 text-ink">{brand.name}</h3>
                <p className="type-body text-charcoal mt-3">
                  {brand.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section
      data-tone="light"
      className="bg-paper mx-auto px-6 md:px-16 pt-12 md:pt-16 pb-20 md:pb-[7.5rem]"
    >
      <div className="mx-auto max-w-shell">
        <SectionEyebrow tone="light">Proof</SectionEyebrow>
        <h2 className="type-h2 text-ink max-w-read mt-4">
          Trusted by Australian businesses that don&rsquo;t have time to mess
          around.
        </h2>

        <div className="mt-16 relative aspect-[21/9] bg-stone/5 rounded-lg overflow-hidden">
          <Image
            src="/imagery/Talent_Group_2024_04.jpg"
            alt="A team of Trade Workwear customers in branded uniforms"
            fill
            sizes="(min-width: 768px) 75rem, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* TODO: replace with real client quote from StarTrack - placeholder voice draft pending sign-off */}
          <Testimonial
            quote={"Ordering used to take an afternoon every month. Now it’s two clicks and the gear shows up in a week. The hours we’ve got back are the real return."}
            name="Hannah Reid"
            role="Procurement Manager"
            company="StarTrack"
          />
          {/* TODO: replace with real client quote from Workfast - placeholder voice draft pending sign-off */}
          <Testimonial
            quote={"We were sceptical about the turnaround claim - every supplier overpromises. They’ve hit around 7 days on every order we’ve placed since switching. No drama, no missed deadlines, no excuses."}
            name="Mark Donnelly"
            role="Operations Lead"
            company="Workfast"
          />
          {/* TODO: replace with real client quote from Aurora Energy - placeholder voice draft pending sign-off */}
          <Testimonial
            quote={"What sold us was that they handle the workwear and the print and the merch out of the same facility. Three suppliers down to one. Our finance team noticed before anyone else."}
            name="Priya Singh"
            role="Head of Procurement"
            company="Aurora Energy"
          />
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

function FinalCTA() {
  return (
    <section
      data-tone="dark"
      className="bg-ink mx-auto px-6 md:px-16 py-section angle-top"
    >
      <div className="mx-auto max-w-read text-center">
        <h2 className="type-h2 text-paper">Set up your team in 10 minutes.</h2>
        <p className="type-body-lg text-bone mt-8">
          Apply for a Trade Account. We&rsquo;ll have you set up properly in a
          week - not a month.
        </p>
        <div className="mt-12 flex flex-wrap gap-4 justify-center">
          <Button variant="primary" href="/trade-account">
            Get started
          </Button>
          <Button variant="secondary" tone="dark" href="/get-in-touch">
            Talk to someone
          </Button>
        </div>
      </div>
    </section>
  );
}
