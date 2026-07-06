# DESIGN-SPINE.md — DirectiveForge landing page

> START HERE before touching any pixel. This teaches how to **decide**, not what to copy. "The last section
> did X" is never a reason; *why* it did X is — and the why may call for a different X here. Authored from
> KB-08 §3. Calibrated against measured references (`REFERENCE-MEASUREMENTS.md`). Facts from `NOTES-GROUNDTRUTH.md`.

## 1. The concept sentence (one line — everything is this sentence in a different medium)

> **It states a number, then shows you the error bar — nothing on the page is prettier than it is true.**

Concept name: **Calibrated Confession.** The page is a *precision instrument and a lab report*, not a product
ad. Trust is earned by evidence and restraint, never asserted by polish. Layout, type, color, motion, and copy
each say this sentence. Anything prettier than it is true is a defect, however nice it looks.

Corollaries that decide hard cases:
- **The data is the hero.** The delta table (real F→B moves, non-overlapping 95% CIs, a regression in the same
  table) is the most persuasive asset DirectiveForge owns. It sits high and is rendered honestly.
- **Confidence intervals are drawn, not just printed** — an actual error-bar object is the visual signature.
- **The regression gets the same visual treatment as the wins.** Not red, not shamed, not buried. That
  equanimity IS the brand.
- **Two voices:** numbers speak in a **mono instrument voice** (tabular figures); prose speaks in a precise
  grotesk **human voice**. The split carries the concept.

## 2. Locks & budgets (grep every diff; any hit = automatic NO)

- **Motion budget = exactly ONE ceremony** on the page: the *re-measure* (hero). Everything else is micro.
- **Accent scope:** the single ember hue appears ONLY on measured-truth affordances — CI error bars, the one
  ceremony, the active install command, `:focus-visible` rings, inline links. Never as decoration, never a fill
  on a card, never on body text runs.
- **Delta direction is NEVER encoded by red/green.** Direction = position + arrow glyph (▲/▼) + the words
  "improvement"/"regression". Color carries no information.
- **One light theme only** (paper report, not terminal skin). No dark mode this release.
- **Lock literals — grep `src/` for these, all must be ZERO:**
  - `transition: all` / `transition:all`
  - animation of layout properties: `width`, `height`, `top`, `left`, `margin`, `padding` inside any
    `transition`/`@keyframes` (transform & opacity only)
  - default easings on ceremony/reveal: bare `ease`, `ease-in-out`, `linear` on the reveal/ceremony (must use
    the tokened `--ease-*`)
  - hype vocabulary (§13): `supercharge|revolutioni|unleash|blazing|game.chang|next.level|effortless|seamless|magic|10x|skyrocket|cutting.edge|powerful`
  - any gradient on a heading (`background-clip: text`), `backdrop-filter` (glass), `filter: blur` blobs
  - a stat/number element missing `tabular-nums`
- **Crown laws (inviolable):**
  1. Every number rendered traces to a `NOTES-GROUNDTRUTH.md` row → a committed repo artifact. No exceptions.
  2. No fabricated social proof, logos, testimonials, star counts, or user numbers — ever.
  3. The name is always the full compound **DirectiveForge**; never "Forge".

## 3. Ordered decision sequence (walk this for every new element)

1. **Job + moment** — what must this element DO, and what should a skeptic *feel*? (usually: "I can verify this.")
2. **Archetype** — which of the five closed archetypes carries the job? Never invent a sixth shape → re-sequence.
3. **Layout** — editorial, asymmetric where it steers the eye; centered ONLY for a true hero statement.
   Reading column ≤ `--measure` (~64ch); instruments may go to `--w-wide`.
4. **Motion or static** — does this moment earn the ONE ceremony? If the ceremony is spent, it's static or micro.
5. **Primitive** — compose from the vocabulary (§5). No primitive fits AND the job recurs ≥2× → extract one and
   add a row; a one-off hand-roll is a defect.
6. **Type / color / a11y** — numbers → mono + `tabular-nums`; prose → sans. Accent only per §2. Contrast ≥4.5:1
   (≥3:1 large/non-text); `:focus-visible` on every control; no info by color alone.
7. **Responsive** — fluid `clamp()`, no abrupt jumps; tap targets ≥44px; instruments may horizontal-scroll on
   mobile *inside their own container* (page body never scrolls sideways).
8. **Verify by measurement** — prove it in the real browser before it's "done" (§16 gate). Asserting is a defect.

## 4. Section archetypes (CLOSED set — the page is a sequence of these five)

| Archetype | Job | Locked behavior |
|---|---|---|
| **Statement** | A full-measure typographic claim (hero, section openers) | Large display sans, `text-wrap: balance`, tight tracking; at most one per viewport; no box, no card — type on paper. |
| **Instrument** | A real data artifact rendered honestly (delta table, CI bars, calibration) | Mono + `tabular-nums`; shared baseline; hairline rules snapped to device px; every value carries n/method/CI or a directional caveat; an `ArtifactLink` to its committed source. |
| **Ledger** | Two-column claim→evidence / is / is-NOT lists | Hairline-ruled rows, no bullets-as-decoration; left = claim (sans), right = evidence (mono path or figure). |
| **Steps** | The numbered quickstart | Ordered, mono `CopyCommand`s; number set in mono; no icons. |
| **Disclosure** | Honest limitations + the regression | SAME visual weight as the wins — not smaller, not greyed to invisibility, not collapsed-by-default-to-hide. Read, not skimmed. |

## 5. Primitive vocabulary (compose; extract only when a job recurs ≥2×)

| Primitive | Job | Locked behavior |
|---|---|---|
| `<Stat>` | A measured value with n / method / 95% CI, **drawing the error bar** | Mono, `tabular-nums`; the CI renders as a real error-bar object (baseline + end-caps) in accent; value settles at the point estimate. |
| `<DeltaRow>` | before→after: baseline (struck/dimmed) → post-fix (ink), with the drawn CI + `ArtifactLink` | Direction via ▲/▼ glyph + word; bar length encodes magnitude (length-as-argument, per Astro ref); never red/green. |
| `<CopyCommand>` | The install/quickstart command, copyable | Mono; copy button keyboard-operable; visually-hidden `aria-live` announces "copied"; accent caret/underline on the active one. |
| `<ArtifactLink>` | A mono repo path → its GitHub blob URL | Monospace; signals "check it yourself"; external, `rel="noopener"`; underline on hover/focus in accent. |
| `<Section>` | Archetype wrapper | One component, `variant` = one of the five archetypes; owns section rhythm + the reveal hook. |

## 6. Type system (the backbone — sweat this most)

- **Display / UI / body:** **Instrument Sans** (self-hosted variable woff2, weight axis). Precise neo-grotesk;
  distinctive without being trendy; dodges default-Inter/Geist median. `font-optical-sizing: auto`.
- **Mono (all numbers / code / paths / commands / CIs):** **JetBrains Mono** (self-hosted variable woff2),
  always `font-variant-numeric: tabular-nums`. This is the instrument voice.
- **Metric-adjusted fallbacks (computed via `scripts/font-metrics.mjs` → CLS 0):**
  - Instrument Sans → Arial: `size-adjust: 127.77%; ascent-override: 75.92%; descent-override: 19.57%; line-gap-override: 0%`.
  - JetBrains Mono → Courier New: `size-adjust: 100.32%; ascent-override: 101.68%; descent-override: 29.91%; line-gap-override: 0%`.
- **Scale (fluid `clamp()`, dramatic contrast — hero ~80px vs label ~12px ≈ 6.6× ):** see tokens in
  `src/styles/tokens.css` (`--fs-display-xl … --fs-micro`).
- **Detailing (non-negotiable):** `text-wrap: balance` on headings; `text-wrap: pretty` on paragraphs; tracking
  −0.02 to −0.035em on display sizes; `~62–66ch` measure on body; real typographic quotes/dashes; non-breaking
  space before units and CI brackets (`0.8333 [0.6644, 0.9266]` kept intact); `::selection` in a faint ember tint.

## 7. Color (OKLCH, derived; lock the values in `tokens.css`)

- **paper** `#FAFAF9` — warm near-white substrate (the "report" ground).
- **ink** `#0A0A0A` — near-black primary text.
- **3 neutrals** derived in OKLCH for hairlines / dimmed labels / struck baselines.
- **accent — one calibrated ember**, `oklch(~0.56 0.16 42)` (a forged-metal ember, nods to "Forge"; NOT neon).
  Reserved per §2. A darker `--ember-ink` variant guarantees ≥4.5:1 where the accent is text.
- **A faint measurement grid** (graph-paper hairlines, very low contrast) is the structural metaphor — used
  *occasionally* behind Instrument sections, never everywhere.

## 8. Motion (the budget IS the design)

- **The ONE ceremony — "the re-measure":** on first scroll-into-view of the hero instrument, one baseline
  figure animates once — `0.3333` (an F) is struck through and re-measured up to `0.75` (B band) as its error
  bar draws in. Fires once, never loops. `prefers-reduced-motion: reduce` → renders the FINAL state instantly,
  zero animation. Measured at P8 (transform read after rAF×2; must animate AND rest at the correct value).
- **Micro-reveal:** section content on entry — opacity 0→1 + translateY(10px)→0, ≤200ms, `--ease-out`
  (`cubic-bezier(0.16, 1, 0.3, 1)`), staggered 50ms in document order, once, disabled under reduced-motion.
- **Hover/focus:** ≤120ms, `transform`/`color`/`opacity` only, never bouncy.
- **Signature ease token:** `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` (arrive, settle, never bounce).

## 9. Grid & space

- `--w-wide: 1080px` (instruments) · `--w-text: 680px` (reading column ≈ 64ch) · gutter `clamp(20px, 5vw, 64px)`.
- Spacing scale on an 8px base (`--s-1…--s-16`); section rhythm `clamp(72px, 10vw, 128px)`.
- Hairlines are exactly 1px on retina (`1px` + device-pixel snapping; never sub-pixel blurs).

## 10. Verification recipe (this project)
```
cd ~/Projects/directiveforge-site
fnm exec --using=22 -- npm run build && fnm exec --using=22 -- npm run preview   # prod build on :4321
npx lighthouse http://localhost:4321 --preset=desktop --output=json   # + mobile
# Playwright MCP: transform after rAF×2 across scroll; CLS full-scroll; getComputedStyle @360/768/1280/1920; reduced-motion
grep -rnE "transition:\s*all|background-clip:\s*text|backdrop-filter|supercharge|revolutioni|blazing|seamless|effortless" src/   # must be empty
```

## 11. Gotchas / war stories (append per elevation pass)
- (empty — fill during P7/P8. Canonical KB-08 trap to pre-empt: a scroll-driven reveal that silently renders at
  0% because the transform was read synchronously — always read after `requestAnimationFrame ×2` + a timeout.)
