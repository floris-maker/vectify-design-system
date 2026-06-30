# Vectify Design System

> Speak local. Build pipeline globally.

Vectify is a B2B GTM-engineering **agency** — not a software product. We help
companies generate qualified conversations through cold outbound in their
prospects' **native language**. Our network of native GTM engineers across
Europe builds and runs campaigns that feel local, relevant, and human — not
translated and ignored.

This design system is the source of truth for everything visual: colors, type,
motion, components, and the tone our copy is written in. The brand reads
**modern, technical, and commercially aggressive — but still clean.** We build
systems, not fluffy marketing campaigns.

---

## Sources

This system was built from:

1. The written brief in `uploads/premium_design_system.txt`.
2. The **real Vectify wordmark** (PNG, white) provided by the user — ink color sampled at `#182E32`, exposed as `--ink-900`.
3. **Live-site reconnaissance** of `https://vectify.io` (Framer build) — screenshots in `assets/screens/` and a markdown extract of the homepage. The brand orange (`#FF4D00`), the italic-serif accent on key words, the radial "sun" glow motif, the hand-drawn line illustrations, the comparison X/✓ pattern, and the peach "Get Started" pill all come from there.

No codebase or Figma file was attached. If you can share either, drop them
in and we'll re-ground every token to the production source of truth.

---

## Index — what's in this folder

| File / folder            | Purpose                                                                  |
|--------------------------|--------------------------------------------------------------------------|
| `README.md`              | This file — brand, content, and visual foundations                       |
| `SKILL.md`               | Skill manifest for Claude Code / agent invocation                        |
| `colors_and_type.css`    | All design tokens (CSS vars) + base type and surface classes             |
| `assets/`                | Logos, marks, background imagery, icon references                        |
| `fonts/`                 | Font references (Inter + JetBrains Mono are loaded from Google Fonts)    |
| `preview/`               | The cards rendered in the **Design System** tab                          |
| `ui_kits/website/`       | Marketing-site UI kit — nav, hero, bento, comparison, testimonials, CTA, footer |
| `slides/`                | (Not generated — no slide template was attached)                         |

### Preview cards (Design System tab)

`preview/` contains every card rendered in the **Design System** tab:
logo, surfaces, orange scale, foreground hierarchy, semantic colors,
display + body type, type scale, spacing, radii, elevation, buttons,
form inputs, bento cards, pipeline table, eyebrows + status pills,
hover/press states, motion, iconography.

---

## Content Fundamentals

Vectify writes like a senior operator talking to another senior operator.
Confident, specific, and short. **No fluff, no jargon-drenched marketing
spin, no emoji.** Every sentence should sound like it could be said out loud
in a sales call without making anyone wince.

### Voice characteristics

- **Direct and declarative.** Lead with the verb. "Book qualified meetings
  in German." not "Discover our innovative solutions for…"
- **Outcome-first.** Talk pipeline, meetings, replies, conversion. Avoid
  abstract value-prop language ("synergy", "empower", "unlock").
- **First-person plural for Vectify, second-person for the reader.**
  "We run native-language outbound. You get the pipeline."
- **Numbers > adjectives.** "3.2× reply rate vs. translated outbound" beats
  "dramatically better results".
- **Sentence-case headlines, never title-case.** Headlines read like
  statements, not chapter titles.
- **Mono-uppercase eyebrows for category labels.** `OUTBOUND` ·
  `PIPELINE` · `EUROPE` — used as taxonomy, not decoration.
- **No emoji.** Ever. They cheapen the tone.
- **Punctuation is restrained.** Periods. Commas. The occasional em-dash.
  No exclamation marks.

### Headline patterns we like

- *Speak local. Build pipeline globally.*
- *Cold outbound, in their native language.*
- *Real buying intent. Not just leads.*
- *We run the system. You take the meetings.*
- *Built by GTM engineers, not by translators.*

### Body-copy examples

> Most outbound to Europe gets ignored because it's translated, not written.
> We hire native GTM engineers in each market and build the campaign from
> the prospect's side of the table.

> You bring the ICP and the offer. We bring deliverability infrastructure,
> native copy, and operators on the ground in 11 markets.

### Words to avoid

`leverage`, `unlock`, `synergy`, `revolutionary`, `cutting-edge`, `solution`
(as a noun), `journey`, `seamlessly`, `delight`, `passionate`, `disrupt`,
`game-changing`, `world-class`, `next-gen`.

### Words we use

`pipeline`, `reply rate`, `meeting booked`, `deliverability`, `inbox`,
`market`, `native`, `operator`, `sequence`, `cadence`, `ICP`,
`qualified conversation`, `intent`, `infrastructure`, `system`.

---

## Visual Foundations

The visual language is **dark, premium, structured, engineered.** Black base
for control and seriousness. Orange for urgency, energy, and the sales-driven
edge. Heavy whitespace. Bento composition. Inter typography. Almost no
illustration — the geometry of the layout *is* the illustration.

### Color

- **Base:** `#050505` deep black. The canvas almost never goes lighter than
  `#0a0a0b` for sections.
- **Cards:** `#111113` — barely lifted off the base; depth comes from
  border treatment, not from luminance jumps.
- **Highlighted rows / nested cards:** `#161618`. Used for selected pipeline
  rows, hovered states inside dense data.
- **Brand orange:** `#FF4D00` (sampled directly from the live site's SVG strokes, `rgb(255,77,0)`). Hotter and more saturated than Tailwind's `orange-500`. Appears as: line-illustration strokes, eyebrow accents on featured cards, focus rings, bar-chart fills, link hovers, and — most importantly — the **radial "sun" glow** that sits behind hero copy and the final CTA.
- **Orange washes:** `rgba(255,77,0,0.06)` to `0.18` for subtle tinting inside featured cards. The signature glow is a `radial-gradient(circle, rgba(255,77,0,0.45) 0%, transparent 65%)` blurred ~6–8px.
- **Brand ink:** `#182E32` (`--ink-900`) is the logo's true color — a deep teal-charcoal, not pure black. Used wherever the logo is placed on light surfaces and as a hint of warmth in dark gradients.
- **Foreground hierarchy:** white at 100 / 80 / 50 / 40 / 24%. Tertiary text
  is ~50% white, never a different hue.
- **Borders:** white at 4–10% opacity. They *suggest* structure rather
  than enforcing it. Featured cards swap the white border for
  `border-orange-500/20`.

### Typography

- **Family:** Inter for sans (body, headlines, UI). **Instrument Serif** for italic accent words inside headlines (e.g. *pipeline*, *deals*, *payroll* on the live site). JetBrains Mono for eyebrows, code, table headers, metadata.
- **The italic-serif accent** is a Vectify signature. One or two key nouns per headline get pulled out in italic Instrument Serif at the same size as the surrounding sans — they read as soft emphasis without breaking the line.
- **Display headlines** are huge — `clamp(56px, 7.5vw, 128px)` — and
  always sentence-cased with a period at the end where it reads as a
  statement.
- **Body copy is large** — 18–24px on the marketing surface, never below
  15px. The product surface tightens to 14–15px for data density but the
  marketing site refuses to.
- **Letter-spacing tightens as size increases:** -0.035em at display,
  -0.025em at h2, 0 at body, +0.18em on uppercase mono eyebrows.
- **Weights used:** 400 body, 500 mono labels, 600 headlines + buttons.
  We almost never use 700+ — it feels heavy and consumer-y.

### Spacing & layout

- **8pt grid.** Tokens at 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128px.
- **Generous breathing room.** Card padding is 32–64px on desktop.
  Section verticals are 96–128px between major blocks.
- **Bento grids** are the default composition for marketing — variable-span
  cards on a 12-column grid where each card is its own dark surface.
- **Container queries** (`@md:`, `@lg:`) drive responsiveness, not viewport
  breakpoints.
- **Max content width** ~1280px on marketing; the app uses fluid layouts
  with a fixed sidebar.

### Backgrounds & imagery

- **No stock photography.** No fake dashboards. No people looking at laptops.
- **Hand-drawn line illustrations are core.** The live site uses outlined-only, ~3px-stroke orange illustrations on dark cards — a laptop with a bar chart, a t-shirt with measurement detail, three figures huddled. Round caps, hand-drawn warmth, no fills. We use these for feature cards, NOT decorative UI icons (those stay Lucide).
- **Signature "sun" / horizon glow.** A radial orange gradient bleeding up from the bottom of hero and CTA sections, often paired with a faint concave arc outline. This is the brand's most recognizable motif — use it sparingly, only on tentpole moments.
- **Subtle gradients** are used as *washes inside cards* (orange wash on featured cards) and as the sun glow described above. Never multi-stop rainbow gradients. Never blue→purple SaaS clichés.
- **Grids and dot patterns** used sparingly behind hero sections at very low opacity (`white/[0.03]`).

### Borders, radii, shadows

- **Radii:** 6 / 10 / 16 / 24 / 32 / pill. Cards are 24px. Buttons are
  pill (full radius). Inputs are 10px.
- **Borders:** 1px, white at 4–10% opacity. Featured = orange/20.
- **Inner shadows** of `0 1px 0 rgba(255,255,255,0.04) inset` give cards
  a subtle top-edge highlight that reads as "lifted glass" without the
  glassmorphism cliché.
- **Outer shadows** are deep and soft on dark — `0 8px 24px
  rgba(0,0,0,0.40)`. Orange CTAs cast a warm glow:
  `0 12px 40px -8px rgba(249,115,22,0.45)`.

### Motion

- **Easing curve:** `cubic-bezier(0.23, 1, 0.32, 1)`. This is the only
  curve. Never use `ease`, `ease-in-out`, or springy bounces.
- **Durations:** 150ms (micro), 250ms (default), 600–800ms (entrance).
- **Entrance pattern:** opacity 0 → 1 paired with a small `translateY(12px)`
  or `scale(0.985)` → identity. Staggered 80–120ms per element for
  cascading reveals tied to scroll (`useInView`).
- **Hover on cards:** `scale(1.015)` + a subtle gradient overlay fading
  in. Never a brightness change, never a border-color flash.
- **Press states:** `translateY(1px) scale(0.99)` on buttons; nothing on
  cards (the hover is enough).
- **No bounces. No spring overshoot. No parallax. No floating SVG blobs.**

### Hover states

| Element                  | Hover treatment                                   |
|--------------------------|---------------------------------------------------|
| Primary button           | Orange-500 → orange-400 (lighter)                 |
| Ghost button             | bg `rgba(255,255,255,0.04)` → `0.07`              |
| Card                     | `scale(1.015)` + orange wash overlay fades in     |
| Link                     | white → orange-400                                |
| Pipeline row             | bg `transparent` → `#161618`                      |
| Icon button              | Icon color white/60 → white/100                   |

### Press / active states

- Buttons: `translateY(1px) scale(0.99)`, 80ms.
- Toggles / segmented controls: brief `scale(0.97)` on the pressed segment.
- No ripple effects.

### Transparency, blur, gradients

- **Transparency** is the primary structural tool: borders, hover
  overlays, eyebrow text, separators are all white-with-low-alpha.
- **Backdrop-blur** is used for the sticky top nav (`backdrop-blur-xl`
  on a `bg-black/60` surface), and nowhere else. We don't do
  glassmorphism cards.
- **Gradients:** strictly two patterns:
  1. **Card hover wash** — `linear-gradient(180deg, white/[0.03], transparent)`
     or the orange variant.
  2. **Image protection** — `linear-gradient(180deg, transparent, #050505)`
     at the bottom of any imagery to ensure text contrast.
  Never multi-stop rainbow gradients. Never blue→purple SaaS clichés.

### Cards (the canonical "card")

```
background:    #111113
border:        1px solid rgba(255,255,255,0.06)
border-radius: 24px
padding:       32–64px (desktop), 24–32px (mobile)
shadow:        0 1px 0 rgba(255,255,255,0.04) inset,
               0 8px 24px rgba(0,0,0,0.40)
hover:         transform: scale(1.015);
               + ::before { gradient overlay fades in }
```

Featured cards swap the border for `rgba(249,115,22,0.20)` and pick up
the orange wash overlay permanently (not just on hover).

### Layout rules

- **Sticky nav** at the top, 64px tall, `backdrop-blur-xl`, semi-transparent
  black. Disappears on print.
- **No floating CTAs**, no sticky chat bubbles, no exit-intent modals.
- **Footers** are dense, bento-like, with small mono labels grouping
  links by category.

---

## Iconography

Vectify uses **two distinct icon vocabularies**:

**1. UI icons — Lucide.** Clean 1.5px-stroke linework, neutral white, used for nav, buttons, table chrome, etc. The live site's small UI glyphs (clock, arrows) are Lucide-style strokes at ~1.33–1.5px.

**2. Brand illustrations — hand-drawn orange line art.** The live site's feature cards each use a custom illustration: laptop+chart ("Consistent Pipeline"), t-shirt ("Tailored to you"), figures+globe ("Built for your sales team"). These are larger (~120×90), drawn at 2.5–3px stroke in `#FF4D00` / `#FF5311`, outlined-only with rounded caps. They feel hand-drawn, not geometric.

> **Substitution flag:** We don't have the original illustration SVGs. The ones in `ui_kits/website/MarketsBento.jsx` and `preview/iconography.html` are stylistic reproductions matching the visible vocabulary on vectify.io. **If you can share the original Framer illustration assets, drop them and we'll swap them in 1:1.**

### Usage rules

- **Stroke width:** 1.5px (Lucide default). Never increase weight.
- **Color:** `var(--fg-1)` (white) for neutral context, `var(--orange-500)`
  for emphasis or action. Never both in the same view.
- **Sizes:** 16, 20, 24, 32. 16px sits inline with body text; 24px is the
  default for nav and buttons; 32px is reserved for feature cards.
- **Icon containers:** when an icon represents a feature/category, place
  it in a 48–64px rounded square (`var(--r-lg)`) with
  `bg: rgba(255,255,255,0.05)` (neutral) or
  `bg: rgba(249,115,22,0.10)` (accent). Container border-radius is
  `var(--r-lg)` (16px), **never circular** for feature icons —
  circular containers feel consumer; square-with-radius reads
  "engineered system."
- **No emoji. No unicode glyphs as decorative icons.** A bullet `·` is
  the only acceptable inline glyph.
- **Loaded from CDN:** `https://unpkg.com/lucide@latest/dist/umd/lucide.js`
  or via the inline SVG component. See `ui_kits/*/Icon.jsx`.

### Logo

The Vectify logo is a custom wordmark with a stylized line-drawn `V`
mark. The mark's signature is the inner curve forming a small bowl
inside the V — read it as both a "V" and a check/tick.

Files in `assets/`:
- `vectify-logo-white.png` — wordmark, white-on-dark (use on `--bg-0`). The real
  wordmark, sourced from production. **There is no light-on-light variant** —
  the brand is built for dark surfaces.
- `vectify-favicon.png` — small favicon
- `illustration-pipeline.png` / `illustration-tailored.png` /
  `illustration-team.png` — bento illustrations, sourced from production
- `hero-pipeline-arc.png` — the V-mark closing-arc artwork (hero ambient)
- `customers/logo-01.png` … `logo-10.png` — real customer logos, white-on-transparent

**Logo color is `#182E32`** (deep teal-charcoal) — *not* pure black.
This is exposed as `--ink-900`. On light backgrounds the logo always
appears in this ink, never in black.

---

## Substitutions to confirm

1. ~~**Logo** — placeholder.~~ ✅ Real logo wired in (`#182E32` ink).
2. ~~**Brand orange** — Tailwind orange-500.~~ ✅ Updated to `#FF4D00`, sampled from live-site SVG strokes.
3. **Headline font** — We're using **Inter** for sans + **Instrument Serif** for the italic accent (closest Google Fonts match to the live site's italic). The live Framer site may be using a paid serif (Saol, GT Sectra, or similar) — confirm if you want an exact match.
4. **Hand-drawn illustrations** — We've reproduced the *style*; we don't have the original SVGs from Framer. If you have them, drop them in `assets/illustrations/` and we'll wire them up.
5. **One product surface, not two.** Vectify is a **GTM agency**, not a SaaS product — there is no operator app. The system contains a single UI kit (`ui_kits/website/`) for the marketing site. Pitch decks, proposals, and case-study pages can be built later as additional kits if needed.
