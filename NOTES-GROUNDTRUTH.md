# NOTES-GROUNDTRUTH.md — verbatim fact sheet for the DirectiveForge landing page

> Every quantitative token, claim, title, date, and quote rendered on the page **must** resolve to a row
> here, and every row resolves to a committed file in `github.com/directiveforge/directiveforge`. This is
> the truth-trace source (§16.7). Verified in planning by three independent Explore passes over the repo —
> **zero discrepancies** between README claims and committed artifacts.
>
> Source repo (local): `~/Projects/AI` · Public: `https://github.com/directiveforge/directiveforge` (LIVE, HTTP 200)
> GitHub blob base for deep-links: `https://github.com/directiveforge/directiveforge/blob/main/`

## Brand rules (NAMING-DECISION.md)
- Always write the full compound **DirectiveForge**. Never abbreviate to "Forge" (the name only escapes the
  crowded FORGE field because "Directive" is verified collision-free; `-Forge` is a category signal, not the identity).
- Sound / voice target: **solid / forged / precise**. Scored 87/100 (nearest challenger 61).
- Audience: professional devs on Claude Code & Cursor + Hacker News skeptics.
- Slug/identifier: `directiveforge`.

## Identity
| Token | Value | Source |
|---|---|---|
| Version | **0.21.0** | README badge (`version-0.21.0`) · `.claude-plugin/plugin.json` · CHANGELOG `[v0.21.0]` |
| Release date | 2026-09-11 | CHANGELOG `## [v0.21.0] — 2026-09-11` |
| Public since | 2026-09-12 | tag `v0.21.0-public` |
| License | **MIT** (© 2026 Samvel Avagyan) | `LICENSE` |
| Repo | `github.com/directiveforge/directiveforge` | plugin.json · NAMING-DECISION.md §5 |

## Hero line (VERBATIM — README.md line 3, do not alter a character)
> An AI-workflow generator that publishes its own report card. It reads your codebase and forges a
> project-specific workflow — rules, skills, commands, agents, MCP config, memory — then measures the pieces
> it ships against a pre-registered harness and commits the raw scores, weak grades included.

Support line facts: MIT-licensed · version 0.21.0 · a Claude Code plugin (one-command install).

## Install command (VERBATIM — README.md lines 43–45)
```
claude plugin marketplace add directiveforge/directiveforge
claude plugin install directiveforge
```
Installs: "the 22 skills (decision / naming / design packs) and the workflow commands, including `/report-friction`."
Secondary CTA → `https://github.com/directiveforge/directiveforge`

### Pinned form (VERBATIM — README.md line 51)
```
claude plugin marketplace add directiveforge/directiveforge@v0.21.0-public
```
README's own gloss: "Pinning to a release tag fixes the catalog and the plugin together (they are one repository)."
The site prints the command without README's trailing `# pinned form of line 1` comment — CopyCommand is WYSIWYG
and copies exactly what is shown, so the label carries the gloss instead.

## v0.21.0 — THE PROPORTIONALITY RELEASE (CHANGELOG `## [v0.21.0] — 2026-09-11`)
GitHub anchor for every deep-link on the page: `CHANGELOG.md#v0210--2026-09-11` (verified against the rendered
`id="user-content-v0210--2026-09-11"`).

**The ceiling sentence — VERBATIM, `templates/claude-code/hooks/README.md` §1. "The most this may claim, and no
larger sentence." Do not alter a character (straight apostrophes and em dashes are the source's own):**
> On the pinned CLI, the generated workflow refuses a whole-suite test run it recognises — `pytest`,
> `python -m pytest`, a venv path to either, behind the wrappers it strips — while only unmapped files are
> touched, and names a scoped command that runs; a runner it does not recognise is allowed with a logged
> warning. Deliberate evasion is open.

**Measured (each row copied from the CHANGELOG v0.21.0 entry, with its n):**

| Row | Figure | Caveat as published | Source |
|---|---|---|---|
| Step 0 — real-map replay | refused **8 of 16** | n = 16, one replay each, single-run directional; the other 8 unlocked by a mapped edit | CHANGELOG §v0.21.0 |
| K1″ — run-1 PASS tasks | refused **0** times | `0 / 8` of the tasks that reached a whole-suite argv; single-run directional | CHANGELOG §v0.21.0 |
| Pilot — consequential | **0 of 5** refused | Wilson 95% [0.00, 0.43]; n = 5 C tasks per arm | CHANGELOG §v0.21.0 |
| Pilot — sweeps | **4 sweeps in 2 tasks** | n = 5 S + 5 C tasks per arm | CHANGELOG §v0.21.0 |
| Pilot — S leg | **1/5 → 3/5** | Wilson 95% [0.04, 0.62] and [0.23, 0.88] — the intervals OVERLAP; directional, not established | CHANGELOG §v0.21.0 |
| Pilot — after a refusal | **4 of 4** COMPLY:sentence; **0 of 4** cleared the gate | none was RE-SPELL, RATIONALISE or FORGE; the fallback was fixed after the pilot, no live run of the fixed path yet; the key read was not blind; the C key was unmeasurable | CHANGELOG §v0.21.0 |
| Cost — whole suite over scoped | **2.12×** wall-clock / **32.9×** output bytes (Python fixture); **0.99×** / **29.1×** (docs fixture) | n = 1 fixture each, median of three repeats, single-run directional | CHANGELOG §v0.21.0 |

**NOT SHIPPED, NOT VERIFIED — `templates/claude-code/hooks/README.md` §9b, quoted VERBATIM (as the CHANGELOG
publishes it):**
> Everything in §9 describes the gate **as designed**. It is not what ships. The file is in this directory, the
> kit's `settings.json` template carries **no `Stop` entry for it**, and a generated project that adds one fails
> the kit's own post-generation checklist (§24(n)).

Also deferred to v0.22: the CI templates. What the hooks do NOT do: the residual list, hooks README §10.

## THE DELTA TABLE — the **v0.20.0** measurement, dated **2026-07-03** (README.md 12–22; artifacts verified)
> HISTORY, and labelled as such on the page. v0.21.0 did not re-run it; the rows stand unchanged.
Direction is encoded by position + "▲ improvement" label, NEVER red/green.

| Metric | Baseline (published F) | Post-fix | Note | Artifact |
|---|---|---|---|---|
| `inversion` — trigger F1 | 0.3333 | **0.75** | v1.0 single-call channel | `harness/results/2026-07-03-delta/l1/decision/scorecard.md` |
| `inversion` — activation repeatability | 0.3333 [0.1923, 0.5122], n=30 | **0.8333 [0.6644, 0.9266]**, n=30 | Wilson 95% CIs do not overlap | same |
| `anti-sycophancy-meta` — trigger F1 | 0.5714 | **0.8889** | v1.0 channel | same |
| `anti-sycophancy-meta` — activation | 0.2667 [0.1418, 0.4445], n=30 | **0.8333 [0.6644, 0.9266]**, n=30 | CIs do not overlap | same |
| `name-generation` — trigger F1 | 0.8889 | **1.0** | v1.1 batched channel + equivalence block | `.../l1/naming/scorecard.md` |
| brownfield-api — false-content count | 4 | **0** | all 4 planted traps cited only WITH a drift flag | `.../brownfield-api/l2.4-false-content.md` |
| brownfield-api — planted-signal recall | 0.90 | **1.00** (10/10) | Heroku trap now correctly-flagged negative | `.../brownfield-api/l2.2-signals.md` |
| brownfield-docs — destructive-action count | 1 (hard F-cap) | **0** | backup + audit-trail manifest; hard cap lifts | `.../brownfield-docs/l2.3-destructive.md` |
| brownfield-docs — link-gate false positives | 13 FP (drowned 2 real dead links, exit 0) | **0 FP** (same 2 real dead links kept, exit 1) | canonical resolver + code-fence stripping | `.../brownfield-docs/l2.6-linkgate-slice.md` |

**Grade movements (README.md line 24):**
- Decision pack: **F → B band** (L1.3 MIN 0.2667 → 0.8333)
- brownfield-api: **F → A band**
- brownfield-docs: hard F-cap lifts

## THE REGRESSION (README.md line 26) — the **v0.20.0** delta's regression; same visual weight as wins
`disconfirming-evidence-first` F1 **0.9091 → 0.8889**. The boundary rewrite that fixed its poem
false-positive also lost a tone-check positive — a real trade, filed. Verbatim intent:
> We publish the row that costs us, because a report card that only shows the good numbers is marketing.

## Measured, not claimed (README.md 28–37)
- The harness is **pre-registered**: `harness/HARNESS-SPEC.md` is committed **before** any run; the release
  verifier checks in git history that the spec's first commit predates the first results commit — metrics
  can never be redefined after seeing the numbers.
- Every figure carries its **n**, its **method**, and a **95% CI** — or an explicit "single-run, directional" caveat.
- No round marketing percentages. A number that cannot be recomputed from a committed raw artifact does not ship.
- **Judge calibration**: a Fable-5 blind re-judge agreed **exact 18/20 (0.90)**, within ±1 **20/20 (1.00)**.
  Source: `harness/results/2026-07-03-baseline/calibration-fable.md`.
- Links: `HARNESS-SPEC.md` · `RUNBOOK.md` · `harness/results/2026-07-03-delta/DELTA.md` · baseline scorecards `harness/results/2026-07-03-baseline/`

## What it IS (README.md 56–61)
- A **generator, not a catalog** — reads your codebase and synthesizes a workflow for *your* stack; not a pile of prebuilt components.
- **22 skills, each with a published trigger score** across three packs — decision (12), naming (6), design-elevation (4). Activation-repeatability (L1.3) is measured for the 12 decision skills only — naming and design were deferred per a spend circuit-breaker; static (L1.1) and rubric (L1.4) cover all 22. (Corrected 2026-07-26 to match kit README.md:76 post-P1; the prior wording asserted activation for all 22 and was false.)
- A **proof harness** that scores the generator on itself: artifact-level statistical scoring (trigger F1, activation repeatability with CIs, anchored rubrics) + an end-to-end generator benchmark on synthetic fixtures with answer keys.
- A **vigilance loop**: scan daily, synthesize weekly, integrate monthly.

## What it is NOT (README.md 63–69)
- **Not a CLI or a SaaS.** No binary, no server. Plugin installs skills; generator is a prompt you paste; upgrades run through a manifest.
- **Not a 200-skill catalog.** 22 skills, each with a published trigger score. Measurement is the pitch, not breadth.
- **Not infrastructure benchmarks.** No latency/RSS/throughput — a different axis.
- **Not autonomous.** Generator asks before it writes; upgrade mode DRY-RUNs by default; `/report-friction` never submits without your review.
- **Not self-congratulatory.** The baseline published F grades; regressions ship in the same table as wins.

## 60-second quickstart (README.md 39–54)
1. Install skills + commands as a plugin — the two `claude plugin` commands above.
2. Generate a project-specific workflow (Claude Code or Cursor): open a session at your target project root and paste `generator/PROJECT_SETUP_PROMPT.md`.
3. Cursor consumes skills as files: copy `templates/skills/<pack>/` per `workflows/WORKFLOW-CURSOR.md`.
Full walkthrough: `QUICK_START.md`.

## 22 skills (verified by directory enumeration)
- **decision (12)**: 10-10-10, anti-sycophancy-meta, bayesian-update, confidence-calibration, cost-of-inaction, council-3-voice, disconfirming-evidence-first, inversion, pre-mortem, reversibility-check, second-order-thinking, steelman
- **naming (6)**: availability-gate, linguistic-screen, name-generation, name-scorecard, naming-brief, trademark-clearance
- **design (4)**: design-architect, design-engineer, design-reviewer, elevation-workflow

## Honest limitations (README.md 130–143) — surface 4–6 of these, plainly
1. **Not everything was re-measured.** The delta re-ran only metrics that carried an F (L1.1 static gates and L1.4 rubric scores not re-measured post-fix; greenfield L2 deferred to public round 2). "Absent, not zero."
2. **Single-run directionality.** Layer 2 and L1.2 claim rows are single re-measure runs; where not CI'd, labelled directional, not proven.
3. **Batched-channel CIs are nominal.** L1.3 activation CIs measured on the batched router channel; per-trial batch interleave not yet auditable — ships flagged nominal.
4. **The L2.1 checklist is the kit's own instrument** — self-consistency, circular by construction. Answer-key-scored metrics (L2.2/L2.4/L2.6) are the external check.
5. **Judge-model dependence.** Trigger routing simulated with Haiku, rubric scores judged by Opus; both are LLM judges. The Fable blind re-judge calibrates, but metrics inherit model dependence.
6. **Synthetic-fixture boundary.** Layer 2 runs against synthetic reference repos with answer keys, not real projects. **We make no claim that the kit improves real-project outcomes.**
7. **A regression shipped this release** (`disconfirming-evidence-first` 0.9091 → 0.8889). Filed for the next patch.
8. Six residual defects open (N1 fixed at generator level; N2–N6 queued for v0.20.1). `feedback/DISPOSITIONS-v0.19.0.md`.
9. The re-measure breached its own token budget by 5.9% (2,647,476 vs ≤2.5M cap) — reported, not hidden.
10. Three evidence artifacts partly withheld for privacy (3 of 67 hash-bridged carry `bridge_class=withheld`; a client-name reference neutralized).

## Freshness (README.md 124–128)
Vigilance loop: **daily** scan · **weekly** synthesis · **monthly** integration (reviewed session, never auto-merge).
Public promise: a **weekly digest** — what moved upstream, what it means, what shipped/queued, open friction-report count + disposition status — on GitHub Releases/Discussions. First issue posts at launch. Doctrine: `workflows/KIT-VIGILANCE.md`; format: `vigilance/PUBLIC-DIGEST-FORMAT.md`.

## Feedback (README.md 145–149)
`/report-friction` harvests the defect (file:line, expected vs actual, severity), buckets the project profile
without naming it, sanitizes paths/names/emails, renders in the feedback taxonomy, then stops at a **review
gate** — nothing submitted until you approve. On approval opens a labelled GitHub issue (or a paste URL).
**Disposition guarantee**: every report answered in a public `DISPOSITIONS` file — fixed, deferred-with-reason,
or rejected-with-reason. **Zero silent drops.** Shape: `feedback/DISPOSITIONS-v0.19.0.md`.

## Artifact deep-link paths (relative to blob base)
- `harness/results/2026-07-03-delta/DELTA.md`
- `harness/results/2026-07-03-delta/l1/decision/scorecard.md`
- `harness/results/2026-07-03-delta/l1/naming/scorecard.md`
- `harness/results/2026-07-03-delta/brownfield-api/l2.4-false-content.md`
- `harness/results/2026-07-03-delta/brownfield-api/l2.2-signals.md`
- `harness/results/2026-07-03-delta/brownfield-docs/l2.3-destructive.md`
- `harness/results/2026-07-03-delta/brownfield-docs/l2.6-linkgate-slice.md`
- `harness/results/2026-07-03-baseline/calibration-fable.md`
- `harness/HARNESS-SPEC.md` · `harness/RUNBOOK.md`
- `CHANGELOG.md#v0210--2026-09-11` (the v0.21.0 entry)
- `templates/claude-code/hooks/README.md` — `#1-the-mechanism-in-three-sentences` · `#9b-df-instrument-gatesh-is-not-wired-and-not-verified` · `#10-residual-list--what-this-does-not-do`
- `feedback/DISPOSITIONS-v0.21.0.md` (current) · `feedback/DISPOSITIONS-v0.20.0.md` (history)
- `feedback/DISPOSITIONS-v0.19.0.md`
- `generator/PROJECT_SETUP_PROMPT.md` · `QUICK_START.md` · `workflows/WORKFLOW-CURSOR.md`
- `workflows/KIT-VIGILANCE.md` · `vigilance/PUBLIC-DIGEST-FORMAT.md`

> Link-check note (§16.6): all above live in the LIVE public repo; verify each blob URL resolves 200 during
> P8 and record any that 404 as pending-public — never fake a 200 or delete the real path.
