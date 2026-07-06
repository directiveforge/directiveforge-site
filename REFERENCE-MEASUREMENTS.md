# Reference Measurements — Best-in-World Dev-Tool Sites

**Purpose**: Real, browser-measured numbers to calibrate the DirectiveForge landing page ("Calibrated Confession" — precision-instrument / lab-report aesthetic). Every value below was read via `getComputedStyle` in a real Chromium at **1280px desktop viewport** on **2026-07-06**. No eyeballing; where a value could not be read it is marked `unavailable`.

> Reading note: `letterSpacing` is reported in px by the browser. The em-equivalent is `px ÷ font-size`. Colors are converted to hex for convenience.

---

## 1. Linear — https://linear.app

*Chosen for: motion restraint + type hierarchy.*

| Property | Value |
|---|---|
| **Hero (h1)** | `The product development system for teams` — **64px** / weight **510** / `Inter Variable` |
| Hero line-height | **64px** (ratio **1.0** — line-height == font-size, dead tight) |
| Hero letter-spacing | **-1.408px** ≈ **-0.022em** (tightened) |
| **Section heading (h2)** | **40px** / weight **510** / line-height **44px** (1.1) / tracking **-0.88px** ≈ -0.022em |
| **Body paragraph** | **15px** / weight **400** / line-height **24px** (1.6) / tracking **-0.165px** ≈ -0.011em |
| **Small / label** | **14px** / weight **510** / line-height **21px** |
| Hero vs body font | Both `Inter Variable`. Hierarchy carried by **size + weight (510 vs 400)**, one typeface only |
| Type-scale ratio | 64 → 40 → 15 → 14 (hero:h2 ≈ **1.6×**; h2:body ≈ **2.67×** — big jump, few intermediate steps) |
| **Transition duration** | Primary CTA ("Sign up") **0.16s (160ms)**; nav buttons **0.1s (100ms)** |
| **Easing** | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` — a custom ease-out (NOT browser-default `ease`) |
| Transitioned props | `border, background-color, color, box-shadow, opacity, filter, transform` (explicit list, not `all`) |
| **Section vertical spacing** | `<section>` padding **128px** top & bottom (consistent across 5 sampled sections) |
| **Max content width** | **1364px** (dominant container, 10 instances); inner text columns 480–560px |
| **Palette** | Near-monochrome dark. Ink `rgb(247,248,248)` ≈ **#F7F8F8**; greys #8A8F98, #626C6D, #D0D6E0; surface `#08090A`. Accent violet **#5E6AD2** (`rgb(94,106,210)`). Effectively **4 colors** (ink + 2 greys + 1 accent) |
| Primary accent hex | **#5E6AD2** (Linear violet) |
| **Motion on load/scroll** | Restrained. 184 elements *declare* an animation, but they are short micro-transitions on hover/scroll-in, not looping motion. On-load the hero is static text; nothing bounces. Motion is opacity/transform reveals, ~160ms, on the custom ease. |

---

## 2. Stripe — https://stripe.com

*Chosen for: typographic rigor.*

| Property | Value |
|---|---|
| **Hero (h1)** | `Financial infrastructure to grow your revenue` — **48px** / weight **300** / `sohne-var` (Söhne) |
| Hero line-height | **55.2px** (ratio **1.15**) |
| Hero letter-spacing | **-0.96px** ≈ **-0.02em** (tightened) |
| Hero color treatment | Rendered with `-webkit-text-fill-color: rgb(129,184,26)` — a **clipped color-fill stop** (green), i.e. the hero is a color-treated headline, not flat ink |
| **Section heading (h2)** | **32px** / weight **300** / line-height **35.2px** (1.1) / tracking **-0.64px** ≈ -0.02em / color `#061B31` |
| **Body paragraph** | **16–18px** / weight **300** / line-height **1.4** (18px→25.2px, 16px→22.4px) / tracking normal |
| **Small / label (nav)** | **14px** / weight **400** / line-height 14px / color `#061B31` |
| Hero vs body font | Both Söhne (`sohne-var`). Signature move: **weight 300 everywhere** (light), even at 48px — hierarchy by size, not by going bold |
| Type-scale ratio | 48 → 32 → 18 → 14 (hero:h2 = **1.5×**; h2:body ≈ 1.8×) |
| **Transition duration** | nav links **0.24s (240ms)**; CTAs **0.24s–0.3s (240–300ms)** |
| **Easing** | Two custom curves: `cubic-bezier(0.45, 0.05, 0.55, 0.95)` (ease-in-out) on nav; `cubic-bezier(0.25, 1, 0.5, 1)` (strong ease-out) on buttons. NOT browser-default |
| Transitioned props | `color, background-color, border-color` (explicit, scoped) |
| **Section vertical spacing** | ~**96px** on major layout blocks (padding lives on inner divs, not `<section>`; large blocks also use 36px sub-padding) |
| **Max content width** | **1266px** (dominant grid container, 12 instances); text sub-columns ~752–856px |
| **Palette** | Ink `#061B31` (navy) + slate greys `#50617A` / `#64748D`; white surface. Accent indigo **#533AFD** (`rgb(83,58,253)`, 140 instances). Effectively **~4 colors** (navy ink + 2 slates + 1 indigo accent), plus the green hero-fill stop |
| Primary accent hex | **#533AFD** (Stripe indigo/blurple) |
| **Motion on load/scroll** | Very restrained on the DOM level — only **5** elements declare CSS animation. Stripe's signature motion (the animated gradient hero backdrop) is canvas/WebGL, decoupled from content; the type itself does not move. Transitions fire only on interaction, 240–300ms. |

---

## 3. Astro — https://astro.build

*Chosen for: performance-first craft + how it renders a comparison/perf table as persuasion.*

| Property | Value |
|---|---|
| **Hero (h1)** | `The web framework for content-driven websites` — **48px** / weight **700** / `Obviously` (display face) |
| Hero line-height | **52.8px** (ratio **1.1**) |
| Hero letter-spacing | **normal** (0) — display face is drawn tight by design, no manual tracking |
| **Section heading (h2)** | **36px** / weight **300** / line-height **40px** (1.1) / `Obviously` |
| **Body paragraph** | **18px** / weight **200** / line-height **27px** (1.5) / `Inter` |
| **Small / label** | **12px** / weight **400** / `MDIO` (mono-ish label face) |
| Hero vs body font | **Three-family system**: `Obviously` (display headings), `Inter` (body), `MDIO` (mono labels/eyebrows). Hierarchy by typeface role, not just size |
| Type-scale ratio | 48 → 36 → 18 → 12 (hero:h2 = **1.33×**; h2:body = **2×**) |
| **Transition duration** | CTAs **0.5s (500ms)** on `cubic-bezier(0.4, 0, 0.2, 1)`; some interactive cards **0.2s (200ms)** on `cubic-bezier(0.25, 0.46, 0.45, 0.94)` |
| **Easing** | `cubic-bezier(0.4, 0, 0.2, 1)` (Material standard) + `cubic-bezier(0.25, 0.46, 0.45, 0.94)`. Custom, not default `ease` |
| Transitioned props | `all` on CTAs (looser than Linear/Stripe); `opacity, background, border-color` on cards |
| **Section vertical spacing** | ~**32px** on the sampled `<section>` wrappers (Astro packs spacing into Tailwind utility divs; the outer sections are thinner than Linear's 128px) |
| **Max content width** | **1280px** (dominant, 13 instances) — matches the viewport; occasional 1536px full-bleed band |
| **Palette** | Dark. Ink `rgb(242,246,250)` ≈ **#F2F6FA**; grey `#BFC1C9`; surface `#0C0F19`/`#060913`. Two accents: cyan **#54B9FF** (`rgb(84,185,255)`) + mint **#4BF3C8** (`rgb(75,243,200)`). Effectively **~4–5 colors** (ink + grey + 2 accents on near-black) |
| Primary accent hex | **#54B9FF** (cyan) with secondary mint **#4BF3C8** |
| **Motion on load/scroll** | Restrained content, only **2** elements declare CSS animation. The craft is in *not* moving text; reveals are subtle. |
| **Comparison / perf table as persuasion** | Astro does **NOT** use an HTML `<table>` on the homepage. The framework performance comparison is rendered as a **horizontal bar chart**: `<div>`s with inline `width` = **66% / 48% / 47% / 30% / 28%** (Core-Web-Vitals-passing rates per framework), classed `bg-a...` accent fills, `h-full flex items-center`. The persuasion is a length-encoded, animatable bar race — Astro's bar longest — rather than a dense numeric grid. Takeaway: render "we're faster/leaner" as **proportional bars with a single accent fill**, not a stat table. |

---

## Calibration Takeaways

Numbers a designer can lock against, distilled from the three sites:

- **Hero type**: display headings run **48–64px**. The two single-typeface sites (Linear, Stripe) tighten tracking to **≈ -0.02em** (-0.96px to -1.408px); the display-face site (Astro) leaves tracking at 0 because the face is pre-tightened. Hero line-height is **1.0–1.15** (dead tight). → For the "instrument" look, set hero ~**56–64px, -0.02em, line-height ≤ 1.1**.
- **Body type**: **15–18px**, line-height **1.4–1.6**. Linear runs the smallest/tightest (15px/1.6, -0.011em); Astro the largest (18px/1.5). → Land body at **16–17px, line-height ~1.5**, and note that best-in-class body tracking is near-zero or slightly negative, never positive.
- **Weight strategy**: two idioms. Linear/Stripe carry hierarchy at **light-to-medium weight** (300–510) and let *size* do the work; Astro goes **bold 700** display over **200 body** for max contrast. A "lab report" reads more precise with the **restrained** idiom (medium display ≈ 500, regular body ≈ 400) — pick one axis (size) to drive hierarchy, not weight-swings.
- **Motion budget**: transitions cluster at **100–300ms** (Linear 100–160ms, Stripe 240–300ms; Astro's 500ms CTA is the outlier — avoid). All three use **custom cubic-beziers, never the browser-default `ease`**. Safe defaults: **150–200ms** on `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (Linear/Astro-card ease-out). Scope transitions to **explicit properties** (color/background/opacity/transform), not `all`. On-load motion is **near-zero** — text is static; only micro-reveals and hover states animate.
- **Layout**: content maxes at **1266–1364px** (Linear 1364, Stripe 1266, Astro 1280) — call it **~1280px** with reading columns narrowed to **~750px**. Section vertical rhythm is generous on the calm sites (Linear **128px**); use **96–128px** between major sections for the unhurried, precise feel.
- **Palette**: all three run **≤ 4–5 distinct colors** — one ink, 1–2 greys, one (Astro: two) accent, on a near-black or white surface. Accents: Linear **#5E6AD2**, Stripe **#533AFD**, Astro **#54B9FF**/**#4BF3C8**. → Pick **one** signature accent and hold the rest to a monochrome ink+grey ramp; that discipline *is* the precision-instrument signal.
- **Persuasion via data (Astro)**: render performance/comparison claims as **proportional bars with inline `width:%` and a single accent fill**, not a numeric `<table>`. Length-encoding is more persuasive and more on-brand for a "measured, not asserted" thesis than a dense grid.
