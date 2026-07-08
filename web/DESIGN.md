<!-- Seeded toward the committed light-and-bold direction during /impeccable init. Re-run /impeccable document in scan mode once the redesign ships, to capture the real tokens and components. -->
---
name: Chelsey Huang
description: The personal-IP hub of a China-first AI × entrepreneurship builder — light, bold, magnetic.
colors:
  ink: "#191817"
  ink-soft: "#55524C"
  paper: "#FAFAF9"
  surface: "#F2F1EF"
  line: "#E2E0DD"
  vermilion: "#EE4D2A"
  vermilion-deep: "#D63E1E"
  on-accent: "#FFFFFF"
typography:
  display:
    fontFamily: "'Smiley Sans', 'MiSans', 'PingFang SC', system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 8vw, 6rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'MiSans', 'PingFang SC', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "'MiSans', 'PingFang SC', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'MiSans', 'PingFang SC', 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  label:
    fontFamily: "'MiSans', 'PingFang SC', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.01em"
rounded:
  sm: "2px"
  md: "4px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.md}"
    padding: "16px 32px"
  button-primary-hover:
    backgroundColor: "{colors.vermilion-deep}"
    textColor: "{colors.on-accent}"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "16px 32px"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
---

# Design System: Chelsey Huang

## 1. Overview

**Creative North Star: "The Confident Broadcast"**

This is the personal-IP surface of an operator at the frontier of AI and entrepreneurship — China-first, globally fluent, unmistakably ahead of the curve. The system reads like a bold keynote slide, not a résumé: near-black ink on clean off-white paper, oversized confident type, acres of air, and a single vivid vermilion that appears rarely enough to feel like a spotlight. The design's job is to make a visitor feel *magnetism and respect* in the first two seconds — "this person is leading, and I want to be in her sphere." Evidence carries the argument: real events, shipped skills, actual posts. The visuals get out of the way and let scale, contrast, and rhythm do the persuading.

It explicitly rejects the generic dark shadcn/dashboard template it currently ships as — grayscale, card-in-card, no point of view. It rejects crypto-bro web3 aesthetics (neon-on-black, glassmorphism, "trading terminal" cosplay), the cluttered Linktree link-dump, corporate-consultancy blandness, and editorial-magazine cosplay (display-serif + italic drop-caps). This is contemporary bold-grotesque, not literary, not neon, not safe.

Because the primary audience is China-first, **Chinese (中文) is designed for, not translated into.** CJK glyphs get their own comfortable size and line-height; the type system leads with a Chinese display face and a bilingual body family so 中文 and English feel equally native.

**Key Characteristics:**
- Light, high-contrast: near-black ink on off-white paper.
- Oversized, tight, confident grotesque headlines.
- One vivid vermilion accent — rare by rule.
- Generous, varied whitespace; editorial rhythm.
- Bilingual by design; 中文 leads and reads native.
- Flat by default; depth is a response to state, never decoration.

## 2. Colors

A near-monochrome light system built on ink and paper, punctuated by a single high-energy vermilion.

### Primary
- **Vermilion** (`#EE4D2A`): The one voice color. Full-bleed hero panels, primary CTAs, key active states, and the occasional oversized accent word. Its rarity is the entire point — a modern vermilion that carries a quiet China-resonant heat without ever becoming literal lantern-red.
- **Vermilion Deep** (`#D63E1E`): Hover / active / pressed state for anything vermilion.

### Neutral
- **Ink** (`#191817`): Near-black. All headlines and primary body text. Reads > 15:1 on paper.
- **Ink Soft** (`#55524C`): Secondary text, captions, metadata. Deliberately kept dark enough to clear 4.5:1 on paper — no light-gray "elegance."
- **Paper** (`#FAFAF9`): The default background. A clean, near-neutral off-white — **not cream, not sand, not warm-tinted.**
- **Surface** (`#F2F1EF`): Subtle insets — input fields, quiet panels, alternating sections.
- **Line** (`#E2E0DD`): Hairline dividers and borders, always 1px.

### On-Accent
- **On-Accent White** (`#FFFFFF`): Text and icons on vermilion fills. Large / bold only.

### Named Rules
**The One Spotlight Rule.** Vermilion covers ≤ 15% of any given screen. If two vermilion elements compete in one viewport, one of them is wrong. The accent is a spotlight, not a paint bucket.

**The Accent-Never-Body Rule.** Vermilion is forbidden for body copy — it clears 3:1 (large/bold) but not 4.5:1. Body text is always Ink; secondary text is always Ink Soft.

**The True-White Rule.** Paper stays at chroma ≈ 0. Never tint the background warm "because the brand feels warm." Warmth lives in imagery and the vermilion, never in a cream body bg.

## 3. Typography

**Display Font:** Smiley Sans / 得意黑 (with MiSans, PingFang SC fallback) — a bold, condensed, high-energy Chinese grotesque for the single biggest statement.
**Headline / Body Font:** MiSans (with PingFang SC, system-ui) — a contemporary, global, unified Latin + CJK family. First-class Chinese, clean Latin, deep weight range.
**Label Font:** MiSans Medium.

**Character:** Two families on a contrast axis — the condensed impact of Smiley Sans against the neutral confidence of MiSans — chosen for voice, not reflex. The pairing is loud where it should be loud (hero) and calm everywhere else. MiSans was picked specifically because it renders 中文 and English as one coherent, modern system, honoring the China-first mandate.

### Hierarchy
- **Display** (700, `clamp(2.75rem, 8vw, 6rem)`, lh 1.02, tracking -0.02em): The hero statement and one or two section anchors only. Where Smiley Sans earns its keep, especially in 中文.
- **Headline** (700, `clamp(1.75rem, 4vw, 3rem)`, lh 1.1): Section titles. MiSans bold, tight.
- **Title** (600, 1.25rem, lh 1.3): Card and sub-section titles.
- **Body** (400, 1.0625rem, lh 1.65): Prose. Cap Latin measure at 65–75ch. Give 中文 blocks slightly more line-height (≈ 1.75) — CJK reads denser.
- **Label** (500, 0.8125rem, tracking 0.01em): Metadata, tags, nav. Sentence case, not tracked-uppercase eyebrows.

### Named Rules
**The 中文-First-Class Rule.** Never shrink Chinese to match a Latin scale. CJK gets its own comfortable size and ≈ 0.1 extra line-height. Set `lang` per block so the right font and spacing apply.

**The No-Eyebrow Rule.** No tiny uppercase tracked kicker above every section. One deliberate named label may exist as brand voice; repeating it as section grammar is forbidden.

## 4. Elevation

Flat by default. Depth is editorial, conveyed through whitespace, scale, and hairline dividers — not through resting shadows. Surfaces sit on the paper at rest. Shadow appears only as a *response*: a lift on hover, a soft glow under the vermilion CTA. This keeps the system crisp and confident rather than soft and cushioned.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 8px 32px -8px rgba(25,24,23,0.14)`): Interactive elements on hover only (cards, media tiles).
- **Accent Glow** (`box-shadow: 0 10px 30px -10px rgba(238,77,42,0.45)`): Under the primary vermilion CTA, to make it read as a physical button.

### Named Rules
**The Flat-By-Default Rule.** If a surface has a shadow at rest, delete it. Shadows are earned by state (hover, focus, press), never worn as decoration. If it looks like a 2014 material card, the shadow is too dark and the radius is too round.

## 5. Components

### Buttons
- **Shape:** Near-square, crisp (4px radius / `{rounded.md}`). Sharpness is voice.
- **Primary:** Vermilion fill, white bold label, `16px 32px` padding, Accent Glow shadow.
- **Hover / Focus:** Background → Vermilion Deep; subtle `translateY(-1px)`; visible 2px focus ring in Ink offset from the fill. Motion eased out (expo), ≤ 200ms.
- **Ghost:** Paper background, Ink label, 1px Line border → border darkens to Ink on hover. For secondary actions.

### Cards / Containers
- **Corner Style:** 8px (`{rounded.lg}`) — slightly softer than buttons, still crisp.
- **Background:** Paper, or Surface for quiet insets. No nested cards, ever.
- **Shadow Strategy:** Flat at rest; Lift on hover for interactive tiles only (see Elevation).
- **Border:** Optional 1px Line for definition; prefer whitespace separation over boxing everything.
- **Internal Padding:** `{spacing.md}`–`{spacing.lg}` (24–48px). Generous.

### Inputs / Fields
- **Style:** Surface background, 1px Line border, 4px radius, Ink text, Ink-Soft placeholder (must still clear 4.5:1 — not a pale gray).
- **Focus:** Border → Ink, 2px Ink ring; no vermilion on inputs (reserve the spotlight).

### Navigation
- **Style:** Sticky, Paper background at 85% opacity with a light backdrop blur, 1px Line bottom border. Ink label links, Ink-Soft at rest → Ink on hover with a 1px vermilion underline that grows in on the active link.
- **Mobile:** Full-height sheet from the right; large Ink links; bilingual labels stacked (中文 lead, EN secondary) where space allows.

### Media Tile (signature)
Full-bleed image or video (she has real event/social footage in `public/videos`), 8px radius, Ink title beneath in Title style. Hover: Lift shadow + 1.03 scale on the media only. This is the workhorse for the "show, don't assert" evidence grids (events, posts, skills).

### Gradient Portrait (signature)
The AIHero-style hero device: a cut-out portrait over a vivid spectrum/gradient field. Reserve for the hero. The gradient is imagery, not a palette token — it does not license gradient text or gradient buttons anywhere else.

## 6. Do's and Don'ts

### Do:
- **Do** lead with near-black Ink on off-white Paper and let oversized type carry the page.
- **Do** treat 中文 as first-class: its own size, its own line-height, correct `lang`.
- **Do** keep vermilion rare (≤ 15% of any screen) so it reads as a spotlight.
- **Do** show evidence — real events, videos, skills, posts — instead of asserting influence.
- **Do** stay flat at rest; earn shadow through state.
- **Do** verify body ≥ 4.5:1 and CTA labels ≥ 3:1; ship a `prefers-reduced-motion` fallback for every animation.

### Don't:
- **Don't** revert toward the generic dark shadcn/dashboard template — grayscale, card-in-card, no point of view. That is anti-reference #1.
- **Don't** drift into crypto-bro web3 aesthetics: neon-on-black, gradient glow, glassmorphism, trading-terminal cosplay.
- **Don't** build a cluttered Linktree / link-in-bio wall of equal-weight buttons and badges.
- **Don't** settle into corporate-consultancy blandness — stock handshakes, safe blue, muted-slate minimalism. Safe = invisible here.
- **Don't** use editorial-magazine cosplay: display-serif + italic drop-caps + broadsheet grid. Wrong lane.
- **Don't** use vermilion for body text, tint the Paper warm, or nest cards.
- **Don't** stack tiny uppercase tracked eyebrows above every section.
