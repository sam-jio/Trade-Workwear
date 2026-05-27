# Trade Workwear - Website Rebuild Brief

> **For Claude Code.** This is the complete, self-contained brief for rebuilding tradeworkwear.com.au. Everything you need is in this document: brand, voice, copy, structure, visual identity, and technical guidelines. Read top to bottom before starting. If something is ambiguous, default to the principles in Section 2 - they govern every decision.

---

## Table of contents

1. Project goal and what "done" looks like
2. Brand principles (read first, refer back often)
3. Verbal identity: voice, tone, taglines, rules
4. Visual identity: colour, type, spacing, components
5. Site architecture and navigation
6. Page-by-page copy and structure
7. Microcopy and system messages
8. Technical guidelines and stack notes
9. What's out of scope (don't build this)
10. Handover and review checklist

---

## 1. Project goal and what "done" looks like

Trade Workwear is repositioning. The current site (tradeworkwear.com.au) is a conventional workwear e-commerce site running on BigCommerce, with sprawling navigation, generic copy, and a hidden enterprise program at the bottom of the homepage. The new site replaces it entirely.

**The new positioning, in one line:** *Workwear. Solved.* Trade Workwear is the company that helps businesses remove the usual headaches from managing uniforms. The system and the relationship matter more than the catalogue. Production speed is a capability - never the lead. The product is excellent; the account experience is the differentiator.

**The visual aspiration:** *modern industrial.* A brand that has the weight and substance of a serious operator, but the discipline and restraint of a modern software company. Dark and confident in its hero and feature sections; clean and readable in its prose sections. Reference brands for the visual register: Aesop, Bellroy, A.P.C. crossed with the structural confidence of Linear and Vercel. Not Hard Yakka, KingGee, or Workwear Group; and not so clean it reads as B2B SaaS without weight. The brand should look like it could weld something, not just configure something.

**What "done" looks like:**

- A three-item top navigation: Shop · Trade Account · Get in Touch
- A content-rich homepage that does the work of about/why-us/proof/CTA in one scroll
- A Trade Account page with a two-tier structure and light application flow
- A Get in Touch page with intent-based routing
- A restyled shop experience (the existing BigCommerce catalogue can stay; the visual layer over it must match the new brand)
- All copy reflects the verbal identity in Section 3
- All visual choices reflect the system in Section 4
- The site loads fast, is accessible (WCAG 2.1 AA), and works flawlessly on mobile

**What success feels like:** a procurement lead or ops manager visiting the site feels relief, not impressed by features. Within 10 seconds they understand the brand is built around long-term Trade Account relationships, not transactional orders. Within 30 seconds they understand this is a simpler way to manage their team's uniforms long term. They apply for a Trade Account by minute three.

**What the brand is NOT:**

- A rush-order print shop
- A retail or showroom business
- A workwear marketplace or ecommerce catalogue
- "The fastest" workwear supplier
- A SaaS / software product

The brand is a uniform management partner with an online-first operations model. Production turnaround (around 7 days on decorated orders) and priority capability for Trade Account Plus customers are real capabilities - they are never the lead message and never the brand identity.

---

## 2. Brand principles (read first, refer back often)

These six principles govern every decision on the build. When in doubt, return here.

**2.1 Convenience is the product. The garment is the price of entry.** Every other workwear company leads with what they sell. Trade Workwear leads with how it works. Quality, range, and price are confidently mentioned, but never the headline.

**2.2 Speak to the orderer, not the wearer.** The buyer is the ops manager or procurement lead - the person who places the order, not the person who wears the gear. Every page should flatter their intelligence, save their time, and respect that they're forwarding this URL to their finance team.

**2.3 Specific over superlative.** "Lightning fast" is a marketing word. "7 day average turnaround, including decoration" is a measurement. The brand uses numbers, times, and verbs. Adjectives have to earn their place.

**2.4 Confident, not loud.** No exclamation marks. No ALL CAPS. No "RUGGED. RELIABLE. READY." energy. The tone is a senior operator who's seen how the sausage gets made and built something better. Quiet authority.

**2.5 Name the old way, don't mock it.** "The phone-call-and-spreadsheet era is over" is fine. "Other workwear companies are dinosaurs" is not. Punch up at the *system*, never at the customer or the competitor.

**2.6 Australian, not bogan.** Proudly local, fast, direct. But the register is closer to Canva or Atlassian than to a tradie-banter brand. Procurement leads want to feel sharp, not blokey.

---

## 3. Verbal identity

### 3.1 The tagline

**Primary tagline:** *Workwear. Solved.*

This is the single most important line on the site. It appears in the hero, in the footer, and as the closing brand statement. Treat it as locked. Don't paraphrase it elsewhere on the site.

### 3.2 The supporting promise

> Uniform management without the usual headaches. Trade Workwear helps businesses simplify ordering, reordering, production, and distribution of uniforms through streamlined Trade Accounts built for growing teams.

This line, or close variants of it, can appear on multiple surfaces. The emotional core is relief - finally a simpler way to manage uniforms. The four facts the brand stands on are still real (setup is one-time, reorders are seconds, turnaround is around 7 days, the industry standard is 2–4 weeks) but they sit behind the relationship promise; they are never the lead.

### 3.3 Voice rules

These rules apply to every line of copy on the site. They override any default copywriting habits.

**Sentence case everywhere.** Headings, buttons, labels, navigation, eyebrows, captions - all sentence case. Never Title Case. Never ALL CAPS.

**Three type weights, three tones.** Regular (400), medium (500), and bold (700) in type; declarative, descriptive, and conversational in tone. Bold is reserved for display headings - it gives the brand the confident weight a workwear-for-serious-businesses register needs. Medium is reserved for inline emphasis and CTAs. Body stays regular. No bolding mid-sentence in body copy.

**Short sentences. Earned adjectives.** If a word isn't doing work, cut it. Every adjective should be defensible.

**Numbers over adjectives.** Not "fast." 7 days. Not "easy." 30 seconds. Not "comprehensive." Workwear, decoration, print, and merchandise - all in-house.

**No dead phrases.** Banned from the site: "passion," "trusted partner," "your one-stop shop," "we pride ourselves on," "best-in-class," "industry-leading" (except where literally true, with a number), "tough Aussie conditions," "we've got you covered," "from consultation to delivery," "end-to-end solutions."

**Name the old way.** Phone calls. Spreadsheets. Sizing chased over text. PDF order forms. 2–4 week lead times because the decoration is outsourced. These are real things to call out - they prove the brand understands the buyer's daily reality.

**Flatter the buyer's intelligence.** The reader is an ops manager or procurement lead. They've seen every workwear pitch. They don't want to be sold to; they want to recognise their own problem in the copy and feel the relief of someone having solved it.

**No exclamation marks. Anywhere.** This is non-negotiable. The brand never raises its voice.

### 3.4 Voice examples - before and after

| ❌ Don't write this | ✅ Write this instead |
|---|---|
| "At Trade Workwear, we pride ourselves on providing high-quality workwear solutions" | "We set your team up once. After that, ordering takes seconds." |
| "Lightning-fast delivery Australia-wide!" | "7 day average turnaround, including decoration. Most suppliers quote 2–4 weeks." |
| "Browse our extensive range of premium workwear" | "Hi-vis, workwear, corporate, hospitality, safety, branded. The product side is sorted." |
| "Contact us today to learn more!" | "Send a message. We'll come back to you within one business day." |
| "Trusted by leading Australian businesses" | "Trusted by Australian businesses that don't have time to mess around." |

### 3.5 Banned and approved words

**Banned outright:** kit (the noun), solutions, passionate, journey, partner (as a verb, e.g. "partner with us" - fine as a noun), unlock, leverage, robust, dynamic, seamless (overused), revolutionary, game-changing, cutting-edge, lightning-fast, world-class, premium (overused - use sparingly), excellence, transformative.

**Approved and encouraged:** sorted, solved, set up, locked in, out the door, in-house, run (as in "we run the production"), serious, fast, real, proper.

### 3.6 Words for specific concepts

To stay consistent across the site, use these specific terms:

- The product collection a business orders from = **uniform suite** (not "kit," not "range," not "wardrobe")
- The premium customer relationship = **Trade Account** (specifically, "Trade Account" for standard, "Trade Account Plus" for the premium tier)
- The act of placing a repeat order = **reorder** (one word)
- The production facility = **our ACT facility** or **our production facility in the ACT**
- The non-workwear capabilities = **decoration, print, and merchandise** (the order matters: decoration first, because it's closest to the core product)

---

## 4. Visual identity

> **Note on v2.** The visual identity has been updated to a *modern industrial* direction. The brand was previously direction-set as clean SaaS; that read as too techy and too light for a workwear company that prints, embroiders, and welds branding onto fabric for a living. The new direction adds weight, density, and substance without losing the discipline and restraint of the original system. The verbal identity (Section 3), site architecture (Section 5), and all copy (Section 6) are unchanged.

### 4.1 Six visual principles

**Weight, not noise.** The brand has visual gravity - deep backgrounds, confident type, substantial spacing. But it earns that weight through restraint, never through decoration. No swooshes, no badges, no "tough" iconography. Density is the only acknowledgement of the industry's grit.

**Dark where it matters, light where it reads.** Hero, feature, and statement sections use Ink backgrounds for weight. Long-form prose, FAQ, and form sections use Paper backgrounds for readability. The contrast between the two creates rhythm.

**Typography does the heavy lifting.** Hierarchy comes from type alone - size, weight, tracking, and the disciplined use of a mono companion for industrial-feel metadata. No decorative graphics. No trust badges. No icons substituting for thinking.

**Real beats rendered.** Real photography of real garments and real production, treated with depth and shadow. No stock, no AI imagery, no 3D mockups. The brand's authority comes from showing the physical craft.

**Numbers are graphics.** "7 days," "2–4 weeks," "3 days" get hero-scale visual treatment with mono-set labels. They're the brand's most credible assets and look like measurements from a control panel, not marketing graphics.

**One brand, one voice, everywhere.** 404 pages, order confirmations, dispatch SMS, invoice PDFs - every surface uses the same system. No exceptions for "small" surfaces; the small surfaces are where brands betray themselves.

### 4.2 Colour system

The system is built around **Ink as the primary brand colour**, with Paper as the readable counterpart. Heroes and feature sections go dark; prose sections go light; the page is a deliberate rhythm of the two.

**Primary**

```
Ink         #0A0A0A   Primary brand background for hero/feature/statement sections
Surface     #171717   Cards, raised surfaces, form fields on dark backgrounds
Steel       #2A2A2A   Borders, dividers, hairlines on dark
Paper       #FAFAF7   Primary background for prose sections; primary type on Ink
Bone        #8A8580   Secondary type, metadata, captions on dark
Charcoal    #1F1F1F   Body type on Paper (slightly softer than pure Ink for readability)
```

**Accent**

```
Accent      #FF5A1F   Primary CTAs, key stats, brand moments. Same orange as v1, much more punch on dark.
```

**Light-mode neutrals** (for Paper-background sections)

```
Slate       #4A4A4A   Body type on Paper sections
Concrete    #E5E5E0   Borders, dividers, tertiary surfaces on Paper
Stone       #1A1A1A   Tinted block placeholders on Paper sections
```

**Functional**

```
Success  #2EAF65   Confirmations, in-stock, shipped states (brighter to read well on Ink)
Warning  #E89020   Low stock, attention (rare)
Error    #E14B4B   Form errors, failed states (rare)
```

**Section colour rules**

The homepage and Trade Account page alternate dark and light sections in a deliberate rhythm. Specifically:

- **Hero sections** → Ink background
- **Trade Account emphasis sections** → Ink background (the "Built around Trade Accounts" section on the homepage; the tier comparison on the Trade Account page). Trade Accounts are the brand's centre of gravity, so they get dark treatment for weight.
- **Step / process sections** → Ink background (Section 3 "How it works" on the homepage)
- **Long-form prose sections** → Paper background (Section 2 "Name the old way"; Section 4 "Speed proof + Beyond uniforms"; the before/after section on Trade Account; the catalogue and PDP utility pages)
- **Stat blocks** can sit on either Ink or Paper - use `tone="dark"` or `tone="light"` accordingly. Section 4's four-up stat row sits on Paper as part of the long-form speed-proof section.
- **Final CTA sections** → Ink background, to close with weight
- **Get in Touch** → matches the marketing-page pattern: Ink hero, Paper body (intent grid, direct contact, location), Ink final CTA. Angled transitions at both Ink/Paper seams. The form sits on Paper for readability; the dark bookends give the page brand weight without compromising the form work.

**Homepage section rhythm** (10 sections): `Dark – Light – Light – Dark – Light – Dark – Light – Light – Light – Dark`. The dark sections alternate with light through the middle of the page rather than stacking. Specifically: Hero (Ink) → Trusted by (Paper) → Name the old way (Paper) → How it works (Ink) → Speed proof + Beyond uniforms (Paper) → Built around Trade Accounts (Ink) → Product range (Paper) → Our brands (Paper) → Social proof (Paper) → Final CTA (Ink).

The Nav bar is a permanent Charcoal (#1F1F1F) frame across every route - see §4.5 Navigation for the spec. It sits as a stable dark band above any section, dark or light. (Earlier v2 versions had the nav scroll-match each section's tone with a 200ms crossfade. That logic was dropped because the crossfade only fired on two routes - the cost in visual weight on the utility pages was higher than the gain, and modern industrial reference brands like Linear, Vercel, and Stripe all run static dark navs as a permanent brand frame.)

**Usage rules**

- Accent appears in **one place per visible screen** - it's a spotlight, not a wash. On Ink it can be slightly more present than on Paper, but never more than 1% of pixel coverage.
- Primary CTAs use Accent fill with Ink text (high contrast both ways: Accent on Ink, Accent on Paper).
- Secondary CTAs: on Ink, use transparent fill with 1px Bone border and Paper text. On Paper, use transparent fill with 1px Charcoal border and Charcoal text.
- Body type on Ink is Paper (#FAFAF7). Body type on Paper is Charcoal (#1F1F1F), not full Ink - Charcoal reads slightly softer at body size and reduces eye strain on long-form copy.
- Never use Accent for body type, large surfaces, or decorative fills.
- One exception for Accent as a border: the Trade Account page's Plus tier card carries a 1px Accent border as a structural device to distinguish the premium path from the standard tier. This is the only place on the site Accent is used as a border. It works precisely because it's the only place.
- Never put dark sections directly adjacent to each other without a transition (a Bone hairline or a moment of Paper). Two dark sections in a row read as one heavy block; the rhythm collapses.

**Angular section transitions.** Where a dark (Ink) section meets a light (Paper) section, the dark section's boundary is clipped at a slight angle (~3° on desktop, slightly steeper on narrower viewports) so the dark/light seam reads as an industrial fold rather than a flat horizontal stripe. The angle goes the same direction everywhere - the boundary line slopes up from left to right. Implemented via `clip-path` on the dark section only; the page bg (Paper) shows through the clipped triangle. 32px fixed clip allowance - subtle on desktop, more pronounced on mobile. Sections retain their `py-section` padding; the clip cuts into the padding area, not into content.

Applied on the Homepage (hero, How it works + Speed proof shared dark block, Final CTA) and Trade Account page (hero, Tiers, Final CTA). Utility pages (Get in Touch, Shop) stay flat - they have no dark/light transitions to angle.

### 4.3 Typography

**Display + headings:** Inter Tight (variable, 500 weight)
**Body:** Inter (400 regular, 500 medium)
**System / industrial:** JetBrains Mono (400 weight, used for stat labels, step numbers, order IDs, account metadata - the brand's industrial signature)

Self-host all three. No external CDN for fonts (performance and consistency).

**Type scale**

| Use | Family | Size | Weight | Tracking | Line-height |
|---|---|---|---|---|---|
| Hero (homepage only) | Inter Tight | clamp 64–88px | 700 | -0.04em | 1.02 |
| H1 (other pages) | Inter Tight | 48px | 700 | -0.03em | 1.1 |
| H2 | Inter Tight | 36px | 700 | -0.03em | 1.15 |
| H3 | Inter Tight | 24px | 700 | -0.02em | 1.25 |
| H4 | Inter Tight | 18px | 700 | -0.01em | 1.35 |
| Body large | Inter | 18px | 400 | 0 | 1.6 |
| Body | Inter | 16px | 400 | 0 | 1.65 |
| Body small | Inter | 14px | 400 | 0 | 1.55 |
| Caption (mono) | JetBrains Mono | 12–13px | 400 | 0.02em | 1.4 |
| Stat numerals | Inter Tight | clamp 56–144px | 700 | -0.04em | 1 |
| Stat label (mono) | JetBrains Mono | 13px | 400 | 0.02em | 1.4 |

**Type rules**

- Sentence case always. No Title Case, no ALL CAPS. This applies to body, headings, captions, eyebrows, buttons, and navigation - everywhere. The brand never raises its voice.
- Three weights: 400 regular for body, 500 medium for inline emphasis and CTAs, 700 bold for display headings (hero, H1–H4, stat numerals). The bold display weight is a deliberate evolution from v2's "two weights only" rule - the brand reads as more confidently industrial with bolder headlines. Never use weights other than 400 / 500 / 700.
- Body line-height is generous (1.6+); long-form copy is the brand's main asset.
- No bolding mid-sentence.
- No italics except for genuine emphasis or titles of works.
- Stat numerals and labels live as a pair: numeral in Inter Tight, label in JetBrains Mono. The mono label is what gives the stat its industrial feel.

### 4.4 Spacing system

Everything is built on an **8px base unit**. All spacing values are multiples of 8.

**Section padding:** 120px top/bottom desktop, 80px top/bottom mobile *(increased from v1 - dark sections need more breathing room to feel intentional rather than crowded)*
**Side padding (mobile):** 24px
**Max content width:** 1200px (with 64px side padding inside)
**Reading width for body copy:** 680px max
**Card padding:** 32px standard, 40px for larger cards
**Element gaps:** 16px (tight), 24px (standard), 48px (loose), 80px (between subsections)

**Grid:** 12-column on desktop, fluid stacking on mobile. Most layouts use 1, 2, or 3 columns.

**Border radius:** 4px on small interactive elements (tags, badges), 6px on buttons and form fields, 8px on cards. Tighter radii than v1 - the modern industrial register reads as more precise with less curve.

### 4.5 Components

**Buttons**

- Primary: Accent fill, Ink text, 48px height, 28px horizontal padding, 6px radius. Weight 500.
- Secondary on dark: transparent fill, 1px Bone border, Paper text
- Secondary on light: transparent fill, 1px Charcoal border, Charcoal text
- Hover: subtle colour shift (Accent → slightly deeper #E84A12 on primary; border colour → full Paper or full Ink on secondary). No lift, no shadow, no scale.

**Forms**

- Fields on dark: Surface background (#171717), 1px Steel border, Paper text, Bone placeholder text
- Fields on light: Paper background, 1px Concrete border, Charcoal text
- Fields are 48px tall, labels above the field (never floating), 6px radius
- Focus state on dark: 2px Accent border. On light: 2px Charcoal border.
- Error states: Error colour with a one-line explainer below
- Forms are single-column always

**Cards**

- On Ink: Surface background, no border. Optional 1px Steel hairline at the top for "section" cards.
- On Paper: Paper background with 1px Concrete border, or subtly raised with a 5% Stone tint
- 8px radius, 32px internal padding

**Stat blocks** (the brand's signature element)

- Number: Inter Tight at clamp 56–144px, weight 700
- Label: **JetBrains Mono** at 13px, weight 400, Bone (on Ink) or Slate (on Paper), sentence case, letter-spacing 0.02em
- 16px gap between number and label
- Optional 1px Steel (on Ink) or Concrete (on Paper) divider above the number, 48px wide, sitting 24px above the numeral
- The numeral is the visual anchor; the mono label is what makes it look like a measurement, not a marketing graphic

Example layout for a stat:

```
---
7
Day average turnaround
```

The numeral big and bold; the mono label small, sentence case, in a tracked monospace font. The monospace treatment alone gives the industrial feel - no need for uppercase.

**Navigation**

- Sticky top bar, 72px tall desktop / 60px mobile
- **Background: Ink (#0A0A0A) - always.** Static solid-black frame across every route. The nav is the same Ink as the dark sections below it on marketing pages, so it reads as continuous brand chrome rather than a discrete band. On utility pages it's the only Ink moment, anchoring the page against Paper content.
- Text: Paper. Logo left, three nav items right-aligned, account icon far right.
- Active nav state: 1px Accent underline with 4px offset.
- Inactive nav: Paper text, no underline.
- Hover on inactive: subtle opacity shift to 70%, no underline change.
- Mobile menu overlay also Charcoal, with a Steel hairline border under the header bar.

**Section eyebrows** (new for v2)

A small mono caption above each major H2, e.g. "The system" above "Built for the person who actually places the order." JetBrains Mono, 12px, weight 400, Bone (on Ink) or Slate (on Paper), sentence case, letter-spacing 0.02em. Use sparingly - one per section maximum. They're a structural device, not decoration. Each eyebrow should be a 1–3 word category label that orients the reader before the H2 lands. The monospace treatment gives the industrial feel; sentence case keeps the brand's voice rule intact.

Eyebrow examples for the homepage:

- Section 2 "Name the old way" → "The problem"
- Section 3 "Set up once" → "How it works"
- Section 4 "The fastest production house" → "The speed"
- Section 5 "Built for the orderer" → "The system"
- Section 6 "The product side" → "The product"
- Section 7 testimonials → "Proof"

Eyebrow examples for the Trade Account page:

- Section 2 "Most workwear suppliers treat every order..." → "The pitch"
- Section 3 "Two ways in..." → "The tiers"
- Section 4 "Less time on workwear..." → "The change"
- Section 5 "Light application..." → "The application"
- Section 6 "Trusted by..." → "Proof"
- Section 7 "Quick questions." → "Quick answers"

### 4.6 Photography direction

**Three categories, all shot with intentional depth and shadow.**

- **Product:** garments shot on Surface (#171717) backgrounds with directional lighting from a single source. Deep shadows on one side. No flat lay or even bright lighting. Premium and considered, not catalogue-clean.
- **Production:** real shots of the ACT facility, treated dark and moody. Embroidery machines lit from a single direction, screen printing mid-pull, hands working ink, stacks of finished orders in a warehouse. Longer lens, shallow depth of field, single-source lighting wherever possible. Documentary in feel, but cinematic in treatment. Late-afternoon or evening light preferred over bright midday.
- **Customer / context:** real customers, real businesses, where permission allows. Shot on-site in their working environment, also treated with depth. A worker in the uniform on their job site, not posed in a studio.

**Treatment**

All brand photography should feel cohesive - same colour grading, same shadow density, same lighting register. Slightly cool in shadow, warm in highlight. Avoid the saturated, sunny, "outdoorsy Australian workwear" treatment that dominates the category.

**Texture matters**

Where possible, include shots that emphasise the materiality of the craft - close-ups of stitched embroidery thread, ink on fabric, the weave of hi-vis material, hands working a press. The brand's authority comes from showing the physical work, and texture is what makes the digital interface feel grounded in real production.

**Banned**

No stock photos. No AI imagery. No isolated white-background catalogue shots. No models with arms crossed. No "diverse team high-fiving." No sunset hi-vis hero shots. No 3D renders. No icons used as substitutes for real photography. No filters that look like Instagram presets (no aggressive contrast, no faded film effects, no orange-and-teal grading).

### 4.7 Motion

Restrained. Motion indicates *cause and effect* only - a button responding to a click, a section entering on scroll, a stat counting up on first view.

- Interactive feedback: 200ms
- Entrance animations: 400ms
- Easing: ease-out for entrances, ease-in-out for state changes
- Never linear

**No:** parallax, hero video backgrounds, animated illustrations, full-screen page transitions, bouncing CTAs, attention-grabbing pulses, fancy hero loading animations.

### 4.8 Accessibility

WCAG 2.1 AA minimum.

- Body type contrast on Ink: Paper on Ink = 18.9:1 ✓
- Body type contrast on Paper: Charcoal on Paper = 16.4:1 ✓
- Bone on Ink (secondary type/captions) = 6.1:1 ✓ (passes AA for normal text)
- Accent on Ink (CTA hover state): 5.2:1 ✓
- Accent button (Ink text on Accent fill) = 10.8:1 ✓
- All interactive elements: visible 2px focus outline (Accent on Ink, Charcoal on Paper)
- All images: meaningful alt text
- All forms: proper labels above each field
- All videos: captions
- No information conveyed by colour alone

---

## 5. Site architecture and navigation

### 5.1 Top navigation

Three items, plus the brand mark and an account icon. That's it.

```
[Trade Workwear]    Shop    Trade Account    Get in Touch        [Account icon]
```

**Mobile:** standard hamburger menu, full-screen overlay when opened, same three items plus account/login.

### 5.2 Site map

```
/                       Home (long-scroll, content-rich)
/shop                   Shop (existing catalogue, restyled)
  /shop/browse-all      All products
  /shop/workwear        Workwear category
  /shop/[category]      Other categories
  /shop/[product]       Product detail
/trade-account          Trade Account page (with light application form)
/get-in-touch           Get in Touch page (intent-based routing + forms)
/account                Customer account dashboard (authenticated)
/account/login          Login
/account/orders         Order history
/account/reorder        Reorder flow (the core Trade Account feature)
/cart                   Cart
/checkout               Checkout
/legal/terms            Terms & conditions
/legal/privacy          Privacy policy
/sitemap                Sitemap
/404                    Custom 404 page
```

### 5.3 Footer

Footer is intentionally short. Four columns on desktop, stacked on mobile.

```
SHOP                 ACCOUNT              COMPANY              CONTACT
Browse all           Login                Trade Account        (02) 6189 1275
Workwear             Reorder              Get in touch         hello@tradeworkwear.com.au
Hi-vis               Order history        Terms                Mon–Fri, 8am–5pm AEST
Eco friendly                              Privacy              [Address, ACT]
```

Below the columns: small wordmark on the left, "© 2026 Trade Workwear. *Workwear. Solved.*" on the right.

No social icons in the footer. No newsletter signup. No payment method logos. (These can be added later if business needs require - but launch lean.)

---

## 6. Page-by-page copy and structure

### 6.1 Homepage

The homepage does the work of about, why-us, proof, and CTA in one scroll. Eight sections. Long but lean - every section earns its place.

**Section 1 - Hero**

```
H1: Workwear. Solved.

Supporting text:
Built for businesses that have outgrown the spreadsheet. 7 day turnaround including decoration. Most suppliers take a month.

Primary CTA: Set up your team
Secondary CTA: See how it works
```

Visual: live screen recording or animated demo of the reorder flow. Not a stock photo.

**Section 2 - Name the old way**

```
H2: Ordering workwear shouldn't be a job.

Body:
But for most Australian businesses, it is. Phone calls to a rep who's on another call. Spreadsheets with everyone's sizes that nobody updates. PDF order forms emailed back and forth. Reorders treated like a brand new transaction every single time. A two-to-four week wait because the embroidery is outsourced, the print is outsourced, and somewhere along the line a job got lost.

It works. It's how it's always worked. But it costs you an afternoon every month, three weeks of lead time, and somehow there's always one person still waiting on their pants.

We thought it was worth fixing.
```

**Section 3 - How it works (three steps)**

```
H2: Set up once. Order in seconds. Out the door fast.

Step 01 - Build your uniform suite, once.
We do the heavy lifting. Garments, decoration, sizing, branding, sign-off - all sorted upfront with your account manager. You end up with a complete uniform suite locked into the system, ready to order against forever.

Step 02 - Order and reorder in seconds.
Need 12 more polos for the Brisbane crew? Two clicks. The system knows the sizes, the branding, the delivery address, and the account it goes against. New starter? Add them in a minute and their full uniform is ready to ship.

Step 03 - Industry-leading production time.
7 day average turnaround, approved order to completion - including embroidery, print, and every other decoration.

CTA: See how it works
```

Visual: three side-by-side product UI screenshots or clean wireframe-style illustrations. Use the stats block component for the "7 days" claim.

**Section 4 - Speed proof + more than workwear**

This section combines two ideas. The speed claim leads. The broader capability emerges as the reason.

```
H2: Most workwear suppliers outsource their decoration. We don't.

Body:
That's the whole reason we're faster. Workwear, embroidery, screen printing, traditional print, and merchandise all happen in our ACT facility, under one roof. No third-party embroiderers waiting in a queue. No "we'll get a quote from our supplier." No two-week lead time just to add a logo.

When you own the decoration, you can move at 7 days. When you outsource it, you quote 2–4 weeks. Most workwear suppliers outsource it.

Stat blocks (4):
7 day - average turnaround, approved order to completion
2–4 weeks - what most suppliers quote
In-house - embroidery and printing on every garment
Australia-wide - delivery on every order

No punctuating speed line on the homepage. Priority turnaround for urgent projects is a Trade Account Plus capability - it lives on the Trade Account page, not here. The homepage stays calm about speed; speed is a fact, not a positioning lead. The "Australia-wide" stat replaces the previously-considered "Same day dispatch" - same procurement-honest territory, less retail / ecommerce register.

Subhead: Beyond uniforms.

Body:
Trade Account customers may also benefit from access to additional branded support across the broader Hello Co. group, including signage, promotional products, print, and branded materials.

No CTA. No capability list. The mention is deliberately quiet and account-adjacent - Trade Workwear is hyper-focused on uniforms; broader capability is available through the group relationship, not the lead pitch.
```

**Section 5 - Built around Trade Accounts**

```
H2: Built around Trade Accounts.

Body:
Anyone can order uniforms. But Trade Accounts are designed for businesses that need a simpler and more reliable way to manage workwear long term.

From onboarding new staff to repeat ordering and distribution, Trade Workwear helps remove the usual headaches from uniforms.

Four benefit blocks, 2×2 grid on desktop, stacked on mobile:

- Dedicated reordering page. A simple page built specifically for your business so approved uniforms can be reordered in seconds.
- Consistent branding. Approved garments, logos, and print setups stored and ready to go.
- Faster repeat ordering. No re-explaining jobs. No re-uploading logos. No starting from scratch every time.
- Built for growing teams. Simple uniform management as your business grows and changes.
```

Section eyebrow updated from "The system" → "The account" - singular, directly signals this section is about the Trade Account relationship.

Visual: product UI screenshots of the dashboard, account view, reorder screen. 16:9 placeholder below the benefit blocks for v1.

**Section 6 - Product and range (confidently brief)**

```
H2: The product side is sorted, too.

Body:
Hi-vis, workwear, corporate, hospitality, safety, branded. Everything you'd expect from a serious workwear company, at the prices you'd expect, in the quality you'd expect.

We won't oversell it. Quality, range, and price are a given. The reason you'll switch to Trade Workwear is everything else.

CTA: Browse the catalogue
```

Visual: tight grid of 6–8 hero products, photographed cleanly.

**Section 7 - Social proof**

```
H2: Trusted by Australian businesses that don't have time to mess around.

Three testimonials, each formatted:
"Quote in the voice of an ops or procurement lead."
- [Name], [Role], [Company]

Logo strip: 6–10 customer logos in a single row, grayscale, equal sizing.
```

For launch, use the existing testimonials from StarTrack, Workfast, and Aurora Energy. Update voice if needed.

**Section 8 - Final CTA**

```
H2: Set up your team in 10 minutes.

Body:
Apply for a Trade Account. We'll have you set up properly in a week - not a month.

Primary CTA: Get started
Secondary CTA: Talk to someone
```

### 6.2 Trade Account page

URL: `/trade-account`

The page has eight sections.

**Section colour rhythm:** dark / light / dark / light / light / light / light / dark. Hero on Ink. The tier comparison on Ink (the page's structural anchor). The before/after section on Paper for readability. Final CTA on Ink to close. The four consecutive light sections in the middle - before/after, application, social proof, FAQ - are carried by content variety; they alternate enough in register (comparison → form → quotes → Q&A) that the page reads with rhythm even without a colour change to do that work.

**Section 1 - Hero**

```
H1: The Trade Account.

Supporting text:
A better way for serious businesses to handle workwear. Set up once, ordered against forever, turned around in around 7 days. Built for the businesses that have outgrown the spreadsheet.

Primary CTA: Apply for a Trade Account
Secondary CTA: See what's included
```

**Section 2 - The pitch (why this exists)**

```
H2: Most workwear suppliers treat every order like it's your first.

Body:
You call. You re-explain the sizes. You re-confirm the branding. You get a quote. You wait. You chase. You get an invoice that doesn't match the PO. Two weeks later, the gear shows up - and you start again next month.

A Trade Account is the alternative. We set your business up properly, once. Your uniform suite, your team, your sizing, your branding, your account terms, your delivery preferences - all locked in. From that point forward, ordering workwear takes minutes, not afternoons. Production runs at around 7 days, not three weeks. And there's a real person on the other end of the phone who knows your business by name.

It's not a discount program. It's a different relationship.
```

**Section 3 - The two tiers**

Two side-by-side cards on desktop, stacked on mobile. Both cards sit on Surface (#171717), no border, 8px radius, 32px padding. The Plus card carries a 1px Accent border - the only place on the site Accent is used as a border, and the structural device that marks the premium path without shouting. See §4.2 for the rule and its exception.

```
H2: Two ways in, depending on how much workwear your business actually goes through.

Subhead body:
The base Trade Account is the front door for any serious business. Trade Account Plus is for the larger operations - usually $30k+ a year in spend - that need priority, fixed pricing, and a dedicated account manager.

Card 1 - Trade Account
For businesses ordering at scale, regardless of size.
- Pre-built uniform suite, saved to your account
- Reorder in seconds, anytime
- 7 day average turnaround, including decoration
- Consolidated monthly invoicing
- Net 30 payment terms on approved accounts
- A real human you can call

Eligibility: No spend threshold. Just a serious business behind it.
CTA: Apply now

Card 2 - Trade Account Plus
For businesses requiring a more managed approach to uniforms across larger teams, multiple locations, or ongoing staff onboarding.

Includes access to priority turnaround support when projects demand it.

Eligibility: $30k+ annual spend across workwear, decoration, print, or merchandise.
CTA: Apply for Trade Account Plus

The Plus card is deliberately premium and relationship-driven, not feature-heavy. Where the standard Trade Account card lists six concrete features for businesses sizing up the offer, the Plus card carries a short framing statement - Plus is invitation-adjacent. The asymmetry between the two cards is the point.
```

**Section 4 - What it actually feels like (before/after)**

```
H2: Less time on workwear. Less mental load. Less waiting.

Body:
A Trade Account changes the operational shape of how workwear works in your business. Here's the before-and-after, in plain terms.

New starter onboarding.
Before: chase sizes, email the rep, wait for a quote, approve it, wait for delivery, hand it over.
After: add them to the system in a minute. Their full uniform ships the same week.

Quarterly reorders.
Before: an afternoon of spreadsheet work, three back-and-forth emails with the rep, a quote, a PO, and a four-week wait.
After: two clicks. Turned around in around 7 days.

Multi-site coordination.
Before: a different conversation for every depot, every state, every cost centre.
After: one account, multiple delivery addresses, separate billing lines, one invoice.

Branded merchandise for a client event.
Before: find another supplier, brief them, wait three weeks.
After: same account, same system, same week.

Finance and accounts payable.
Before: invoices that don't match POs, sporadic billing, payment terms that change with each order.
After: consolidated monthly invoicing, net 30, predictable cash flow.
```

Visual: a two-column comparison treatment for each row, with subtle dividers.

**Section 5 - Application**

```
H2: Light application. Qualification happens after.

Body:
We'll ask for the basics upfront - business name, contact details, rough current spend, what industries you operate in. Once we've reviewed it, an account manager will be in touch to talk through the right tier, run through your uniform requirements, and get you set up properly.

No long forms. No procurement gauntlet. The application takes about two minutes.

Form fields:
- Business name
- Your name
- Role
- Email
- Phone
- Roughly how much do you spend on workwear per year? (select range: <$10k / $10–30k / $30–100k / $100k+)
- What industries does your business operate in? (multi-select or text)
- Anything else we should know? (optional)

Primary CTA: Apply now

Microcopy beneath the form:
We'll review your application within one business day. If it's a fit, an account manager will call to walk through next steps. If it's not, we'll let you know - and you can still order from us anytime through the shop.
```

**Form behaviour.** When a user clicks the standard Trade Account CTA in §3, the page scrolls to the form and auto-focuses the Business name field - the natural first input. When they click the Trade Account Plus CTA, the spend-range field auto-focuses instead - the most relevant qualifier for a Plus-tier applicant. The form heading and field set stay the same in both cases; the spend-range value is the actual tier signal.

**Section 6 - Social proof (partner-level)**

```
H2: Trusted by Australian businesses that order seriously.

Three testimonials from partner-level customers, plus a logo strip.
```

**Section 7 - FAQ**

The smallest set of questions that does the job. Long FAQs are a code smell.

**Visual treatment.** Each Q&A pair sits in a subtly bordered container - 1px Concrete border, 8px radius, 32px internal padding. This gives the FAQ section its own visual identity in a stretch of consecutive Paper sections without breaking the light rhythm.

```
H2: Quick questions.

Q: Is there a contract or lock-in?
A: No. You can place orders, pause, or close your account anytime. A Trade Account is a tool, not a tie-down.

Q: Do I have to hit a minimum spend?
A: The standard Trade Account has no threshold. Trade Account Plus is for businesses doing $30k+ per year.

Q: What if my spend grows over time?
A: We'll move you to Trade Account Plus as soon as you qualify. No forms, no re-application - your account manager will flag it.

Q: Can I still buy individual items through the shop?
A: Yes. The shop is open to everyone. A Trade Account just makes ordering at scale dramatically easier.

Q: Who handles the production?
A: We do. Workwear, embroidery, screen printing, traditional print, and merchandise are all produced in our ACT facility. That's why we can move at around 7 days when most suppliers quote 2–4 weeks.

Q: Where do you deliver?
A: Australia-wide. Around 7 day average turnaround on decorated orders.
```

**Section 8 - Final CTA**

```
H2: Stop ordering workwear the hard way.

Body: Apply for a Trade Account. We'll have you set up properly in a week.

Primary CTA: Apply now
Secondary CTA: Talk to an account manager
```

### 6.3 Get in Touch page

URL: `/get-in-touch`

**Section 1 - Hero**

```
H1: Get in touch.

Supporting text:
Whether you're sizing up a Trade Account, after a quote on a one-off order, or just want to talk through what your business needs - we'll have someone useful on the line.
```

**Section 2 - Intent grid (the page's main feature)**

A 2×2 grid of tiles. Each tile is selectable; clicking it scrolls to the relevant form below or filters the form's follow-up questions.

```
H2: What can we help with?

Tile 01 - Set up a Trade Account.
For businesses that want workwear sorted properly.
→ Routes to Trade Account application

Tile 02 - Get a quote.
For one-off orders, branded merch, print, or a custom job.
→ Opens the quote form below

Tile 03 - Talk to a human.
For everything else - questions, ideas, existing orders, partnerships.
→ Opens the general contact form

Tile 04 - Existing customer support.
For order status, returns, or account help.
→ Shows phone and email directly
```

**Section 3 - Dynamic form**

Fields adjust based on the tile selected above.

```
H2: Tell us what you need.

Form fields (default):
- Your name
- Business name
- Email
- Phone (optional)
- What do you need? (textarea)
- How soon do you need it? (select: ASAP / This month / Just exploring)

Primary CTA: Send it through

Microcopy beneath:
We'll come back to you within one business day. Faster if it's urgent - flag it and we'll move.
```

**Section 4 - Direct contact**

```
H2: Prefer to skip the form?

Body:
Call us. Email us. We're a real business with real people answering.

Phone: (02) 6189 1275
Email: hello@tradeworkwear.com.au
Hours: Monday to Friday, 8am–5pm AEST
```

**Section 5 - How we operate**

```
H2: Online-first. Operations in Canberra.

Body:
Trade Workwear operates as an online-first business with production and operations based in Canberra. We do not operate public retail stores or customer showrooms. This allows us to focus entirely on streamlined production, fulfilment, and account-based service for businesses Australia-wide.
```

No map placeholder. The brand is online-first; an embedded map signals "come visit us" which contradicts the positioning. The address can stay as a quiet metadata line in the footer for shipping / admin purposes only.

**Section 6 - Final nudge**

```
H2: Not sure where to start?

Body: Just send something through. We'll figure out the right person to put on it.

Primary CTA: Send a message
Secondary CTA: Call (02) 6189 1275
```

### 6.4 Shop pages

The existing BigCommerce catalogue stays. The build needs to apply the new visual identity to it.

**Category pages**

- Apply the new type system (Inter Tight headings, Inter body)
- Remove or rewrite generic category descriptions ("Browse our extensive range of premium hi-vis workwear..." → write specific copy per category)
- Filter UI: use the form component spec from Section 4.5
- Product grid: 4 columns desktop, 2 columns mobile, generous gap, clean product cards

**Filter architecture** (catalogue index)

Three filter dimensions, layered by visual prominence:

1. **Category** (primary, single-select) - text tabs across the top of the catalogue: All / Workwear / Hi-vis / Corporate / Hospitality / Safety / Branded. Active tab uses the 1px Accent underline (same pattern as the nav active state).
2. **Gender** (secondary, multi-select) - chip pills in a row below the category tabs: Men / Women / Unisex (no possessives; brand voice prefers system-oriented labels over retail framing). Default state: Paper background, 1px Concrete border, Ink text. Hover: Charcoal border, optional Stone 5% background tint. Active: Ink fill, Paper text, no shadow, no animation beyond colour transition. Empty selection = show all genders.
3. **Manufacturer brand** (tertiary, multi-select) - checkboxes inside an "Advanced filters" disclosure that toggles open from a small text button. Native checkboxes styled with `accent-ink`, sentence-case labels. Empty selection = show all brands.

Filters combine via AND across dimensions. A `Clear filters` text button appears on the right side of the filter area whenever any non-default filter is set.

**Empty state.** If a filter combination returns zero products, keep the filter rows visible and render in the grid area:

```
No products match the current filters.
Try removing a filter or browsing all products.
[Clear filters]
```

The procurement UX should feel stable rather than broken. No dead-end "No products found" panels.

**Filters to defer until real product metadata exists:** composition (cotton / polycotton / polyester), sustainability (recycled / organic / fair-trade), certifications, fit, weather/seasonality, compliance tags. Don't build filters without trustworthy structured data - fake complexity damages trust.

**Product detail pages**

- Hero: large product image left, info right
- Title in H2 (36px Inter Tight)
- Price range in H3 (no subtotal calculation; real pricing depends on volume tiers + decoration cost + setup fees, which is a quote-generation problem, not a UI problem)
- Primary CTA: **Request a quote** (consultative, matches Trade Workwear's account-based model). Not "Add to cart" - assumes pricing, cart logic, account terms, and backend order state that don't exist in v1.
- Configurator (right column, top to bottom):
  1. Manufacturer brand (mono Slate, small)
  2. Product name (H2)
  3. Metadata strip: code · category · gender (mono Slate)
  4. Price range (H3, Charcoal)
  5. Product description accordion (collapsed by default, single TODO-flagged placeholder body for v1)
  6. Turnaround selector (same component as Shop index)
  7. Colour picker (visual grid using the colour's hex value, not Stone-tinted placeholders - gives buyers a real-ish swatch pre-photography; 2px Charcoal border + Accent checkmark badge when active)
  8. Decoration positions (chip pills; click opens a modal - see below)
  9. Tips block ("How decoration works" - mockup approval + artwork formats)
  10. Size + quantity row (6 native number inputs labelled S / M / L / XL / 2XL / 3XL; total quantity shown beside the legend)
  11. Primary CTA + microcopy

**Decoration positions** (chip pills, click → modal):

Seven options for v1: Front left chest / Front right chest / Back middle / Back top / Left sleeve / Right sleeve / Other - describe in notes. Unconfigured pill: Paper bg, Concrete border, Ink text, trailing `+`. Configured pill: Ink fill, Paper text, trailing `✓`. A summary list of configured positions sits below the pill row showing position · decoration type · file or "artwork to follow" · dimensions.

**Position modal** (native `<dialog>`, focus-trapped, ESC and backdrop dismiss):

- Decoration type radio chips: Embroidery / Print
- Artwork: native file input (accepts PDF / AI / EPS / SVG / PNG / JPG) OR a "I'll send the artwork later via email" checkbox (mutually exclusive)
- Dimensions: optional width × height in cm
- Additional notes: optional textarea
- Actions: Remove (edit mode only), Cancel, Save

**Tips block** copy:

- "We send a mockup for approval before production starts. Nothing goes through the line until you've signed off."
- "Preferred artwork formats: PDF, AI, EPS, SVG, or PNG at 300dpi. We'll clean up vector art before production."

**Deferred for v1** (TODO when real product metadata exists):

- Four-tab structure (Description / Specs / Decoration policy / Shipping) per the original spec. v1 ships with a single accordion to avoid fake-looking empty tabs.
- Per-product available sizes (real garments vary - one-size aprons, S–4XL hi-vis, etc.). v1 shows every product with the same six sizes.
- Real product photography. Hero and thumbnails are Stone-tinted placeholders.
- Backend file upload. v1 captures the filename client-side; the quote submit logs the payload to console.
- Related products at the bottom - comes when there's real photography to support it.

**Cart and checkout**

- Single column on mobile, two columns on desktop (items left, summary right)
- Clear stat blocks for totals
- Trust signals are facts, not badges: "7 day average turnaround," "Free shipping," "Real humans at (02) 6189 1275"

### 6.5 Account dashboard (authenticated)

URL: `/account`

This is where the Trade Account experience lives. Dark mode option here (per Section 4.2).

Sections:

- Overview: recent orders, quick reorder, account manager contact
- Team: saved team members and their sizes
- Uniform suite: the products locked into the account
- Reorder: the core flow - two clicks to a repeat order
- Orders: full order history with status, tracking, invoices
- Account: company details, billing, addresses

Detailed UI spec is out of scope for the initial public-site build. Stub these pages with the navigation structure and apply the visual system; full functionality comes in phase 2.

---

## 7. Microcopy and system messages

The brand's voice has to extend into every small surface. These are the lines that get used everywhere - write them once, use them consistently.

### 7.1 Buttons and CTAs

| Context | Copy |
|---|---|
| Primary homepage CTA | Set up your team |
| Secondary homepage CTA | See how it works |
| Apply for Trade Account | Apply now |
| Apply for Trade Account Plus | Apply for Trade Account Plus |
| Browse products | Browse the catalogue |
| Contact form submit | Send it through |
| Add to cart | Add to cart |
| Proceed to checkout | Checkout |
| Sign in | Sign in |
| Create account | Create an account |
| Reorder | Reorder |
| View order | View order |

### 7.2 Form labels and helpers

| Context | Copy |
|---|---|
| Email label | Email |
| Email placeholder | (none - labels above, no placeholder substitution) |
| Phone label | Phone (optional) |
| Submit success | Locked in. We'll come back to you within one business day. |
| Submit error | Something didn't work. Try again or call (02) 6189 1275. |
| Required field error | This one's required. |
| Invalid email error | That doesn't look like an email address. |

### 7.3 System messages

| Context | Copy |
|---|---|
| 404 page H1 | This page is missing. |
| 404 body | Bit like the third pair of pants in every order from your last supplier. Try the homepage. |
| 404 CTA | Back to home |
| Order confirmation H1 | Order locked in. |
| Order confirmation body | We'll have this with you in around 7 days - including decoration. We'll email when it ships. |
| Order shipped subject line | Out the door. |
| Order shipped body | Your order is on the truck. Tracking: [link]. ETA [date]. |
| Account created | Account ready. Set up your team and uniform suite next. |
| Cart empty | Nothing in here yet. |
| Search no results | Nothing matched. Try fewer words, or call us - we'll find it. |
| Newsletter signup confirmation | You're in. We'll only email when there's something worth saying. |

### 7.4 Email subject lines

Trade Account application received: *Application received. We'll be in touch.*
Trade Account approved: *You're in. Welcome to Trade Workwear.*
Order placed: *Order locked in.*
Order shipped: *Out the door.*
Quarterly check-in: *Quick check-in from Trade Workwear.*

---

## 8. Technical guidelines and stack notes

### 8.1 Stack assumption

The build assumes a modern frontend stack. The existing site runs on BigCommerce Stencil. Two paths forward, depending on scope:

**Path A - replace the front-end, keep BigCommerce as the commerce engine.** Build a custom storefront in Next.js (or similar) that uses BigCommerce's Storefront API. This gives full control over the experience while keeping inventory, cart, checkout, and orders on the existing platform. Recommended.

**Path B - restyle the existing Stencil theme.** Faster to ship, but constrained by Stencil's templating system. Acceptable for a launch, but the brand's full design ambition will be limited.

Default to Path A unless the project constraints rule it out.

### 8.2 Performance targets

- Largest Contentful Paint: < 2.0s on 4G
- First Input Delay: < 100ms
- Cumulative Layout Shift: < 0.1
- Lighthouse Performance score: 90+
- Total page weight on the homepage: < 1.5MB

**Practical implications**

- Self-host fonts (don't rely on Google Fonts CDN for critical render)
- Use next-gen image formats (AVIF, WebP) with proper fallbacks
- Lazy-load below-the-fold images
- Avoid heavy JavaScript on the homepage - the page must work and look correct without JS for the critical content
- No third-party chat widgets, popup tools, or analytics scripts that block render

### 8.3 SEO basics

- Each page has a unique title and meta description
- Use semantic HTML (h1, h2, sectioning elements)
- Open Graph tags for social sharing
- Structured data (Organization, Product, FAQPage where applicable)
- Sitemap.xml at /sitemap.xml
- Robots.txt configured

**Homepage meta**

```
Title: Trade Workwear - Workwear. Solved.
Meta description: Set up your uniform suite once. Reorder in seconds. 7 day average turnaround including decoration. Australia's smartest workwear company, built for serious businesses.
```

### 8.4 Analytics and tracking

- Google Analytics 4 or Plausible (privacy-respecting alternative - recommended)
- Form submission events
- CTA click events
- No third-party advertising trackers
- Cookie banner: minimal, only if required by jurisdiction

### 8.5 Forms and backend

The application form on the Trade Account page and the contact forms on Get in Touch need to submit somewhere. Options:

- Direct integration with a CRM (HubSpot, Salesforce) via API
- Submit to a custom endpoint that emails the team and creates a CRM record
- At minimum: submit to a Google Sheet or Airtable for review during launch, with email notification

Confirm with the team before build.

### 8.6 Browser support

- Chrome (latest 2 versions)
- Safari (latest 2 versions, including iOS)
- Firefox (latest 2 versions)
- Edge (latest 2 versions)
- No support for IE11

### 8.7 Domain and hosting

- Domain stays: tradeworkwear.com.au
- Hosting: Vercel, Netlify, or similar for the Next.js front-end (Path A)
- BigCommerce backend stays on its current hosting

---

## 9. What's out of scope (don't build this)

To keep the launch lean, the following are explicitly **out of scope for v1**:

- Long-form blog or content hub
- Industry-specific landing pages (trades, hospitality, etc.) - the homepage covers this
- Live chat widget
- Newsletter signup (footer mentions it; don't build the flow yet)
- Instagram or social media embeds anywhere
- "Our team" or staff photo pages
- Career or jobs page
- Customer reviews/ratings beyond the homepage testimonials
- A separate "About" page (homepage absorbs it)
- A separate "Why choose us" page (homepage absorbs it)
- Wishlist functionality
- Currency switcher (AUD only)
- Multi-language support
- Account dashboard full build (stub only; phase 2)
- SMS dispatch notifications (phase 2)
- Mobile app

If the team wants any of these later, they're easy to add. Launch with the lean version.

---

## 10. Handover and review checklist

Before going live, every page must pass this checklist. If any item fails, fix it before launch.

### 10.1 Copy

- [ ] No "kit" anywhere
- [ ] No exclamation marks
- [ ] No Title Case headings (sentence case only)
- [ ] No ALL CAPS body or button text
- [ ] No banned words from Section 3.5
- [ ] "Workwear. Solved." appears in the hero and footer
- [ ] "7 days" appears in hero, how-it-works, and Section 4 stat block
- [ ] "2–4 weeks" industry comparison appears in at least two places
- [ ] Trade Account two-tier structure is clear
- [ ] Every CTA matches the table in Section 7.1

### 10.2 Visual

- [ ] Colours match the v2 system in Section 4.2 exactly (Ink #0A0A0A, Paper #FAFAF7, Accent #FF5A1F)
- [ ] Inter Tight, Inter, and JetBrains Mono loaded and applied correctly (all self-hosted)
- [ ] No emoji anywhere
- [ ] No drop shadows, gradients, or glow effects
- [ ] All photography is real (no stock, no AI imagery)
- [ ] Photography is moody, shadow-heavy, single-source lit
- [ ] Accent colour appears in only one place per visible screen
- [ ] Stat blocks use the v2 spec - Inter Tight numeral + JetBrains Mono sentence-case label
- [ ] Stat blocks have the 1px hairline divider above the numeral where specified
- [ ] Section eyebrows (mono, sentence case) appear above each major H2 on the homepage
- [ ] Dark/light section rhythm holds: hero → light prose → dark stats → light prose → dark final CTA
- [ ] Nav background crossfades between Ink and Paper on scroll
- [ ] Two adjacent dark sections separated by a Bone hairline (never blur into one block)
- [ ] Generous spacing (120px section padding desktop) - sections feel intentional, not crowded

### 10.3 Functional

- [ ] All three nav items work
- [ ] Trade Account application form submits and notifies the team
- [ ] Contact form submits and routes correctly based on intent tile
- [ ] Shop catalogue loads from BigCommerce
- [ ] Cart and checkout work end-to-end
- [ ] Account login works
- [ ] All CTAs link to the right destination
- [ ] 404 page is custom (not default)

### 10.4 Performance and accessibility

- [ ] Lighthouse score 90+ on Performance, Accessibility, Best Practices, SEO
- [ ] WCAG 2.1 AA verified with an automated tool (axe DevTools)
- [ ] Page loads in under 2 seconds on 4G
- [ ] All images have meaningful alt text
- [ ] Keyboard navigation works everywhere
- [ ] Focus states visible on all interactive elements

### 10.5 SEO and analytics

- [ ] Each page has unique title and meta description
- [ ] sitemap.xml exists and is submitted to Google Search Console
- [ ] robots.txt configured
- [ ] Analytics tracking working
- [ ] Open Graph tags set on every page

### 10.6 Final smell test

Read the homepage out loud. If any sentence sounds like every other workwear company in Australia, rewrite it. If any sentence sounds like a marketing brochure, cut it. If a procurement lead at a growing Australian business would forward this URL to their boss and feel proud of doing so - we're done.

---

## Appendix A - Quick reference card

**Tagline:** *Workwear. Solved.*

**Hero supporting line:** *Built for businesses that have outgrown the spreadsheet. 7 day turnaround including decoration. Most suppliers take a month.*

**The key numbers:**
- ~7 days - average turnaround (approved order to completion)
- 3 days - rush turnaround when a project demands it
- 2–4 weeks - what most suppliers quote
- 10 minutes - Trade Account setup
- 30 seconds - typical reorder

**Top nav:** Shop · Trade Account · Get in Touch

**Visual direction:** modern industrial - dark heroes/feature sections, light prose sections. References: Aesop, Bellroy, Linear, Vercel. Not Hard Yakka, not pure SaaS.

**Colour codes (v2):**
- Ink #0A0A0A (primary dark surfaces)
- Surface #171717 (cards, form fields on dark)
- Paper #FAFAF7 (prose backgrounds, type on dark)
- Charcoal #1F1F1F (body type on Paper)
- Bone #8A8580 (secondary type on dark)
- Accent #FF5A1F (CTAs, key moments)

**Type:** Inter Tight (display, 500/600), Inter (body, 400/500), JetBrains Mono (stat labels, eyebrows, mono captions)

**Trade Account tiers:**
- Trade Account - no spend threshold
- Trade Account Plus - $30k+/year

**Phone:** (02) 6189 1275
**Email:** hello@tradeworkwear.com.au
**Hours:** Mon–Fri 8am–5pm AEST
**Location:** ACT (production facility)

---

*End of brief.*
