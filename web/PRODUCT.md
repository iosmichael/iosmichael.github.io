# Product

## Register

brand

## Users

**Primary: China-first, globally fluent.** Chinese-speaking founders, investors, operators, and followers are the core audience — Chinese (中文) leads visually and in voice, and must read as fully native, never as a translation layer. A second tier is her Silicon Valley / NYC network (English, first-class quality, equal craft — not an afterthought).

They arrive to answer one question fast: *who is Chelsey and why should I follow / partner with / learn from her?* Context is usually a warm inbound — a link shared in a group chat, a post, a talk, or an introduction. They are skimming on mobile as often as desktop, deciding in seconds whether she is the real thing.

The job to be done: **understand her range and her authority quickly, feel the pull of her sphere, and take the next step** — follow, read, reach out, or (later) join the private network.

## Product Purpose

A single collective home for Chelsey Huang's personal IP brand. It gathers everything that orbits her into one confident surface:

- **Hackathon & events** she hosts.
- **AI agent skills** she has developed and ships.
- **Opinion / building blogs** — her point of view on doing entrepreneurship with AI.
- **Social media showcases** — proof of reach and influence.
- **Ventures** she leads or incubates (CSIL.AI, Pitch.MCN, Roseever) — evidence of range, not the subject themselves.

**The strategic model is public magnetism → private value.** The public site is a marketing and influence surface whose job is to grow her sphere and establish her as a *leading mindset* on building with AI and challenging others to use it. It does not transact. The selling — resources, courses, skills, subscription letters — happens inside a private network. Success for this site is reach and credibility: the visitor leaves convinced she is elite and influential, and enters her orbit.

Future surfaces (courses, subscription letters) will extend this hub; the architecture should anticipate them without building them yet.

## Brand Personality

**Sharp · Confident · Global.**

An assured operator at the frontier of AI and entrepreneurship — decisive, opinionated, internationally fluent, and unmistakably elite. The voice has a point of view and states it plainly; it challenges rather than reassures. Bilingual by nature, moving between 中文 and English without seams. Aspirational but earned — every claim of influence is backed by visible work (events, skills, posts, results).

Emotional goals: the visitor should feel **magnetism and respect** — "this person is ahead of the curve, and I want to be in her sphere."

## Anti-references

- **The generic dark SaaS / shadcn dashboard template** it currently ships as — grayscale, card-in-card, no point of view. This is the baseline to escape, not preserve.
- **Crypto-bro / web3 aesthetics** — neon-on-black, gradient glow, glassmorphism, "trading terminal" cosplay. CSIL.AI is quant-serious, not degen.
- **Cluttered influencer link-in-bio / Linktree dumps** — a wall of equal-weight buttons and badges signals hustle, not authority.
- **Corporate consultancy blandness** — stock handshakes, safe blue, muted-slate "trust me" minimalism. Safe reads as invisible here.
- **Editorial-magazine cosplay** — display-serif + italic drop-caps + broadsheet grid. Wrong lane; the brand is bold-grotesque and contemporary, not literary.

## Design Principles

1. **Credibility through evidence.** Never just assert influence — show it. Real events, shipped skills, actual posts and numbers do the persuading. The work is the argument.
2. **One person, many ventures.** Chelsey is the throughline; CSIL.AI, Pitch.MCN, and Roseever are proof of range, not co-headliners. A single confident voice unifies them — resist letting the site fracture into separate brand islands.
3. **China-first, globally fluent.** 中文 leads and must feel native — typography, rhythm, and copy crafted for it, with English held to the same standard. Bilingual is a strength to design *for*, not a burden to bolt on.
4. **Public pull toward private value.** Every surface is a growth engine that widens her sphere and hints at the deeper, private layer — magnetic, generous with proof, never a hard sell.
5. **Bold restraint.** Commit hard to a distinctive, elite look — confidence and contrast over decoration. One vivid accent, big type, air. Strangeness earned; timidity avoided.

## Accessibility & Inclusion

- Target **WCAG 2.1 AA**. On the light, high-contrast theme, verify body text ≥ 4.5:1 and the vivid accent (vermilion CTA) against white ≥ 3:1 for large text / interactive states — bump toward ink if borderline.
- **Bilingual legibility is an a11y requirement, not just an aesthetic one.** Chinese (中文) glyphs need comfortable size and line-height (CJK reads denser than Latin); do not shrink 中文 to match a Latin scale. Set `lang` correctly per block.
- **Reduced motion is mandatory.** Ambitious first-load and reveal motion must each have a `prefers-reduced-motion: reduce` fallback (crossfade or instant).
- Keyboard-navigable throughout; visible focus states that survive the bold light theme; honor color-blind-safe contrast for the accent (don't encode meaning in the orange alone).
