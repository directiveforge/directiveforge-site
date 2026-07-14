# OPERATOR-DEPLOY.md — the one manual step

The site is finished and measured (see `MEASUREMENT-REPORT.md`). Deploying is the operator's step — by design,
nothing goes to a public/production domain without your sign-off. The building agent deliberately did **not**
deploy, for two safety reasons:
1. No Vercel auth was available to it (`vercel login` is interactive; no token was shared).
2. The connected Vercel MCP's `deploy_to_vercel` takes no directory argument ("deploy the current project"),
   which risked deploying the wrong sibling repo (the private `~/Projects/AI` kit). That risk was not taken.

Everything below is a 1–2 minute operation once you're authenticated.

## Prerequisites
- Node **≥ 22.12** (this repo pins `22.22.2` in `.node-version`; Vercel honors it).
- The repo builds clean: `npm install && npm run build` → `dist/`.

## Option A — Vercel CLI (fastest, gives a preview URL)
```bash
cd ~/Projects/directiveforge-site
npx vercel login          # one-time, interactive
npx vercel                # creates a PREVIEW deployment → prints the preview URL
# (do NOT run `npx vercel --prod` yet — that is the apex cutover, gated below)
```
Vercel auto-detects Astro (also pinned in `vercel.json`): build `astro build`, output `dist/`. Preview URLs
carry `x-robots-tag: noindex` by default, so the preview stays out of search.

## Option B — Git import (if you push this repo to GitHub)
1. `gh repo create directiveforge-site --public --source=. --push` (or your preferred remote).
2. In the Vercel dashboard: **Add New → Project → import the repo**. Framework preset auto-detects **Astro**.
3. Every push builds a preview; the production branch builds production (see the apex step below).

## The apex cutover — directiveforge.com (do this only after you approve the preview)
1. In the Vercel project: **Settings → Domains → add `directiveforge.com`** (and `www` if desired).
2. Point DNS at Vercel (apex `A 76.76.21.21`, or the `ALIAS`/`ANAME` Vercel shows; `www` → `cname.vercel-dns.com`).
3. Promote the reviewed build to production: `npx vercel --prod` (CLI) or set the production branch (git import).
4. **Canonical is `www` (shipped 2026-07-14).** Production serves `www.directiveforge.com`; the apex
   `directiveforge.com` 308-redirects to it. `astro.config.mjs` `site` = `https://www.directiveforge.com`, and
   `Base.astro`/`index.astro` read `Astro.site`, so sitemap + canonical + OG + JSON-LD all match production. To move
   hosts later, edit `site` in the config — nothing else hardcodes a host.

## IndexNow (search-engine ping — automatic)
Every production deploy auto-submits the site's URLs to IndexNow (Bing / Yandex / Seznam / Naver / Yep) via
`.github/workflows/indexnow.yml`, which fires on Vercel's production `deployment_status` — so a fresh build is
discovered in minutes, not on the next organic crawl. No secret is needed: the key at
`public/da2e66428b193eb09cdbec284de9c097.txt` is public by design. To re-ping by hand, run the **IndexNow**
workflow (Actions → Run workflow) or `npm run indexnow` locally (`npm run indexnow -- --dry-run` previews the payload).

## Post-deploy re-verify (recommended, 1 min)
Re-run Lighthouse against the live URL to confirm the CDN numbers match the local build:
```bash
npx lighthouse https://<your-preview-url>/ --preset=desktop --view
```
Expect the same 100/100/100/100 · CLS 0 (network will move LCP a little).

> Reminder from the brief: do not announce, do not point the apex at the build, and do not open PRs against the
> DirectiveForge kit repo until you've reviewed the preview and signed off.
