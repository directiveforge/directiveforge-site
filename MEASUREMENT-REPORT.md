# MEASUREMENT-REPORT.md — the landing page's own report card

> DirectiveForge's landing page ships with its *own* measured report card, built the way the product preaches:
> **verify by measurement, never "looks good to me."** Every number below was measured against the
> **production build** (`npm run build` → `npm run preview` on `:4321`), not the dev server. Raw evidence is
> committed in `measurement/` (Lighthouse JSON) and `measurement/screenshot-*.png`.
>
> Environment: Astro 7.0.6 static · Node 22.22.2 · Chrome (Lighthouse 12) · Playwright (Chromium). Measured 2026-07-07.

## 1. Lighthouse (production build) — mobile + desktop

| Category | Desktop | Mobile | Gate | Verdict |
|---|---|---|---|---|
| Performance | **100** | **100** | ≥98 | PASS |
| Accessibility | **100** | **100** | 100 | PASS |
| Best Practices | **100** | **100** | 100 | PASS |
| SEO | **100** | **100** | 100 | PASS |

Raw: `measurement/lh-desktop.json`, `measurement/lh-mobile.json`.

## 2. Core Web Vitals

| Metric | Desktop | Mobile (throttled) | Gate | Verdict |
|---|---|---|---|---|
| CLS (full scroll) | **0.00** | **0.00** | < 0.01 | PASS |
| LCP | **0.4 s** | **1.5 s** | < 2.0 s | PASS |
| TBT | **0 ms** | **0 ms** | — (proxy for INP) | PASS |
| Total transfer | — | **89 KiB** | small | PASS |

CLS measured via a `layout-shift` PerformanceObserver across a **complete scroll** of the page: `0` shifts
recorded. Font strategy confirmed: `font-display: swap` + metric-adjusted fallbacks (fontkit-computed
`size-adjust`/`ascent`/`descent` overrides) → **zero layout shift** through the swap, and Instrument Sans is
present by first paint (`document.fonts.status === 'loaded'`).

## 3. Motion proof (measured, not asserted) — the one ceremony

The hero "re-measure" was measured by reading `transform`/`opacity` across the armed→measured trigger (after
`requestAnimationFrame ×2` + settle):

| Element | Armed (pre) | Rested (final) |
|---|---|---|
| `.ceremony__num-post` opacity | `0` | `1` |
| `.ceremony__strike` transform | `matrix(0,0,0,1,0,0)` (scaleX 0) | `matrix(1,0,0,1,0,0)` (scaleX 1) |
| `.c-post-dot` transform | `matrix(0,0,0,0,0,0)` (scale 0) | `none` (scale 1) |
| `.c-move` transform | `matrix(0,0,0,1,0,0)` (scaleX 0) | `none` (scaleX 1) |

→ **It animates AND rests at the correct final value.** (This caught, and fixed, the canonical KB-08 bug:
the armed-state rules referenced a global `.js` class that Astro's scoped styles were rewriting to
`.js[data-astro-cid-…]` — never matching `<html class="js">`, so the ceremony silently rendered its final
state and never animated. Fixed with `:global(.js)`; re-measured green.)

**Reduced-motion parity** (emulated `prefers-reduced-motion: reduce`): ceremony carries `is-measured`
immediately, `post` opacity `1`, `transition-duration` `0s`, strike `none` — **final state, zero animation.**

**Motion model (deliberately restrained):** the hero ceremony is the **only** entrance motion on the page.
Scroll-reveal was removed from every non-hero section — an earlier fail-safe timer revealed all sections at
once ~2.5 s after load (measured: 23/23 `is-in` at `scrollY 0`), which killed the choreography and read as
"everything pops in together." Removing it is more on-concept (the spine's "budget IS the design; one
ceremony") and eliminates the whole stuck-hidden bug class — non-hero content renders instantly (measured: **0
`.reveal` elements**). Remaining motion = the one ceremony + interaction micro-states (hover / copy / focus).

## 4. Accessibility (axe-core, production build)

| Surface | Serious/Critical | All violations |
|---|---|---|
| Desktop (1280) | **0** | **0** |
| Mobile (390) | **0** | **0** |

Ruleset: `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice`. axe's `color-contrast` audit passing
confirms the `--ember` (graphics-only, 4.30:1 non-text) / `--ember-ink` (text/glyph, 6.84:1) split.

**Keyboard path** (measured): first `Tab` → skip-link ("Skip to content"); `Enter` → `document.activeElement`
becomes `<main id="main">` (focus *moves*, not just scroll — `tabindex="-1"` applied). `:focus-visible` ring
present on controls (`.header-copy` outline `2px solid`). The scrollable command areas are keyboard-reachable
(`tabindex="0"` + focus ring).

One axe finding was raised and **fixed** during this pass: `scrollable-region-focusable` (serious) on the
`overflow-x:auto` command areas → added `tabindex="0"` + `role="group"` + `aria-label` + a focus ring. Re-run: 0.

## 5. Responsive (getComputedStyle + scroll probe at 4 widths)

| Width | Page scrolls horizontally? | Tap targets < 44px |
|---|---|---|
| 360 | **No** (`canScrollX = 0`) | 0 |
| 768 | **No** | 0 |
| 1280 | **No** | 0 |
| 1920 | **No** | 0 |

No horizontal *page* scroll at any breakpoint. At 360px `documentElement.scrollWidth` reports `437` — this is
the **internal** `overflow-x:auto` scroll of the install-command instrument (intentional per the spine:
"instruments may horizontal-scroll inside their own container; the page body never scrolls sideways"), and a
`window.scrollTo(9999,0)` probe confirms the page itself cannot move (`scrollX = 0`), reinforced by
`body { overflow-x: clip }`.

## 6. Link-check (§16.6)

All **17** external GitHub links (repo + 16 committed artifact blob paths) resolve **HTTP 200** — the public
repo `github.com/directiveforge/directiveforge` carries every artifact the page cites. **No pending-public
404s.** The only non-200 is the canonical/OG reference `https://directiveforge.com/` (`000`) — **expected**:
the apex domain is not cut over yet (that is the operator's step at the review gate). It is a `<link
rel="canonical">` / `og:url` target, not a user-facing clickable link.

## 7. Truth-trace (the DirectiveForge gate)

Every quantitative token rendered in `<main>` was extracted and traced. All resolve to `NOTES-GROUNDTRUTH.md`
→ `src/data/site.ts` (the single source) → a committed repo artifact. Categories:

- **Measured values** — CIs `[0.1418, 0.4445]` / `[0.6644, 0.9266]`, F1 `0.3333 → 0.75`, `0.5714 → 0.8889`,
  `0.8889 → 1.0`, activation `0.2667 / 0.8333`, recall `0.90 → 1.00 (10/10)`, regression `0.9091 → 0.8889`,
  counts `4 → 0` / `13 → 0` / `1 → 0`, calibration `18/20` / `20/20`, `n=30`, `95%` — trace to the delta/baseline scorecards.
- **Structural** — version `0.20.0`, `v0.19.0` (dispositions filename), `2026`, skill counts `22 / 12 / 6 / 4`,
  `200`(-skill), `60`(-second), step numbers `01/02/03`.
- **Harness metric names** — `L1.1 / L1.4 / L2.1 / L2.2 / L2.4 / L2.6` and artifact filenames (`l2.3-…`).

**Zero invented metrics.** No round marketing percentages. Every stat renders with `tabular-nums` (verified on
`.ceremony__num-post`, `.delta-nums__post`, `.stat__value`, baselines).

## 8. Distinctiveness gate (§1)

- **Swap-the-logo test** — *Would this design work equally for any other dev tool?* **No.** The entire page is
  built around one ownable idea no competitor has: a **drawn confidence-interval error bar** (the `<Stat>` /
  `<DeltaRow>` / ceremony instruments, the logomark itself is an error bar, the OG card is a mini report card).
  Swap in another product and the central apparatus — before→after dumbbell plots with Wilson CIs on a graph-
  paper ground, a struck-F re-measured to B, point-estimates rendered hollow with a "no CI" caveat — has
  nothing to say. It is DirectiveForge-specific by construction.
- **200px-thumbnail test** — recognizable shrunk small? **Yes.** The error-bar logomark, the paper substrate,
  the single ember accent on the CI, and the mono-instrument voice read at thumbnail size (the OG image is the
  proof).
- **Generic-signature tells (§1.1)** — audited, **zero present**: no purple/indigo gradient, no gradient-on-
  heading, no glassmorphism/backdrop-filter, no blurred blobs, no 3-equal-card grid, no emoji-as-decoration,
  no default-Inter (self-hosted Instrument Sans + JetBrains Mono), no centered-everything (asymmetric editorial
  hero + hairline-ruled ledgers), no hero→features→testimonials→pricing skeleton (a sequence of the five
  archetypes: Statement · Instrument · Ledger · Steps · Disclosure).
- **§1.5 self-critique — final verdict:** A skeptical senior designer's honest read is no longer "this looks
  AI-generated." The data instrument is the hero, the regression sits at the same visual weight as the wins,
  the copy states mechanisms and links artifacts instead of asserting its own trustworthiness, and the one
  ceremony is measured to actually fire. **Verdict: unmistakably DirectiveForge.**

## 9. Banned-pattern grep (`src/`) — all zero

`transition: all` **0** · §13 hype words **0** · layout-property animation in transitions **0** · gradient-on-
heading / `backdrop-filter` / `filter: blur` **0** · `@keyframes` **0** (all motion is transitions on
transform/opacity/color) · every instrument number `tabular-nums` **✓**.

---

### Scope / honesty notes (§16 requires declaring bounds)
- Lighthouse + CWV measured on the **local production preview** (`localhost:4321`), the same build that
  deploys. Real-CDN numbers will differ slightly (network), but the build, bytes, and CLS are deployment-identical.
- Distinctiveness §8 is a reasoned self-assessment against the swap-logo / thumbnail / signature tests, not a
  third-party study.
- Reduced-motion + reduced-motion CLS were emulated via Playwright `emulateMedia`, not tested on physical AT.
- `directiveforge.com` canonical is intentionally unresolved until the operator cuts the apex over.
