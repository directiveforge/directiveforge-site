# directiveforge-site

The landing page for **DirectiveForge** — an AI-workflow generator that publishes its own report card.
Content source of truth: `github.com/directiveforge/directiveforge` (see `NOTES-GROUNDTRUTH.md`).

Built the way the product preaches — **verify by measurement, not "looks good to me."** The page ships with
its own measured report card (`MEASUREMENT-REPORT.md`) and the design decision-spine it was built from
(`DESIGN-SPINE.md`). Design method dogfoods DirectiveForge's own KB-08 design pack.

## Stack
- [Astro](https://astro.build) (static output, zero JS by default; islands only for the copy button, the
  section reveal, and the one hero ceremony)
- Hand-written CSS with OKLCH design tokens (`src/styles/`) — no CSS framework
- Two self-hosted variable fonts (Instrument Sans + JetBrains Mono), metric-adjusted fallbacks → CLS 0

## Requirements
- **Node ≥ 22.12** (see `.node-version`). Astro 7 requires it.

## Develop
```bash
npm install
npm run dev        # http://localhost:4321
```

## Build & preview the production bundle
```bash
npm run build      # → dist/
npm run preview    # serves dist/ (use this for Lighthouse — dev numbers are inflated)
```

## Deploy
Fully static. Deploy `dist/` to Vercel (preview URL first). The apex `directiveforge.com` is cut over by the
operator at the review gate — not automatically.

## Repo docs
- `DESIGN-SPINE.md` — the locked design decision-spine (concept, tokens, archetypes, motion budget).
- `NOTES-GROUNDTRUTH.md` — every rendered number traced to a committed source artifact.
- `REFERENCE-MEASUREMENTS.md` — measured calibration pass against best-in-world dev-tool sites.
- `MEASUREMENT-REPORT.md` — the page's own acceptance report card (Lighthouse, CLS, axe, truth-trace, …).
