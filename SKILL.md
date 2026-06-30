---
name: vectify-design
description: Use this skill to generate well-branded interfaces and assets for Vectify, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick orientation

- **Brand promise:** "Speak local. Build pipeline globally." — B2B native-language outbound.
- **Tone:** modern, technical, commercially aggressive, premium, controlled. Black base + orange edge. No emoji, no fluff, no stock photography.
- **Tokens:** `colors_and_type.css` — surfaces (`--bg-0..4`), foreground (`--fg-1..5`), brand orange (`--orange-300..700`), spacing/radii/shadows/motion.
- **Type:** Inter (sans), JetBrains Mono (mono labels). Sentence-case headlines, mono uppercase eyebrows.
- **Cards:** `#111113` on `rgba(255,255,255,0.06)` border at 24px radius. Featured cards swap border to `rgba(249,115,22,0.20)` with orange wash.
- **Motion:** single curve `cubic-bezier(0.23, 1, 0.32, 1)`, durations 150/250/600–800ms, 80–120ms stagger.
- **Icons:** Lucide, 1.5px stroke. White neutral, orange accent. 48–64px square containers w/ `--r-lg`.

## Files

- `README.md` — full content + visual + iconography guidance
- `colors_and_type.css` — design tokens
- `assets/` — logos
- `preview/` — design system tab cards
- `ui_kits/website/` — marketing site components (Vectify is an **agency**, not a product — there is no app UI)
