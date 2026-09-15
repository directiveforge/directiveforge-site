// ============================================================================
// Single source of truth for every fact rendered on the page.
// Each value here traces to a row in NOTES-GROUNDTRUTH.md → a committed artifact
// in github.com/directiveforge/directiveforge. Truth-trace gate (§16.7) reads this.
// ============================================================================

export const REPO = 'directiveforge/directiveforge';
export const REPO_URL = `https://github.com/${REPO}`;
export const BLOB = `${REPO_URL}/blob/main/`;

export const VERSION = '0.21.0';
export const RELEASE_DATE = '2026-09-11';

export const INSTALL_LINES = [
  'claude plugin marketplace add directiveforge/directiveforge',
  'claude plugin install directiveforge',
] as const;
export const INSTALL_ONELINE =
  'claude plugin marketplace add directiveforge/directiveforge && claude plugin install directiveforge';
// The pinned form of line 1 (README.md): a release tag fixes the catalog and the
// plugin together — they are one repository.
export const INSTALL_PINNED =
  `claude plugin marketplace add directiveforge/directiveforge@v${VERSION}-public`;
export const INSTALL_PINNED_NOTE =
  'Pinning to a release tag fixes the catalog and the plugin together — they are one repository.';

// Verbatim hero line — README.md line 3. Do not alter a character.
export const HERO_LINE =
  'An AI-workflow generator that publishes its own report card. It reads your codebase and forges a project-specific workflow — rules, skills, commands, agents, MCP config, memory — then measures the pieces it ships against a pre-registered harness and commits the raw scores, weak grades included.';
// The verbatim hero line, split at its own sentence boundary (h1 = sentence 1).
// Non-breaking hyphen (U+2011) in "AI‑workflow" so text-wrap:balance can't split
// the compound into a dangling "An AI-" line. Renders identically to a hyphen.
export const HERO_H1 = 'An AI‑workflow generator that publishes its own report card.';
export const HERO_LEAD =
  'It reads your codebase and forges a project-specific workflow — rules, skills, commands, agents, MCP config, memory — then measures the pieces it ships against a pre-registered harness and commits the raw scores, weak grades included.';

// --- Delta instrument -------------------------------------------------------
// HISTORY. Every row in this block is the v0.20.0 measurement, dated 2026-07-03.
// It stands unchanged; v0.21.0 did not re-run it. Label it as such wherever it renders.
export const DELTA_VERSION = '0.20.0';
export const DELTA_DATE = '2026-07-03';
export type Endpoint = {
  display: string;      // exact string as published
  value: number;        // numeric for bar/marker geometry
  ci?: [number, number];
  ciDisplay?: [string, string];
  n?: number;
};

export type ScoreRow = {
  kind: 'score';
  skill: string;
  metric: string;
  baseline: Endpoint;
  postfix: Endpoint;
  direction: 'up' | 'down';
  note: string;
  artifact: { path: string; label: string };
};

export type CountRow = {
  kind: 'count';
  skill: string;
  metric: string;
  baseline: { display: string; value: number };
  postfix: { display: string; value: number };
  note: string;
  artifact: { path: string; label: string };
};

export type DeltaRowData = ScoreRow | CountRow;

// Scores are on a 0–1 measurement track (higher is better). CIs are Wilson 95%.
export const SCORE_ROWS: ScoreRow[] = [
  {
    kind: 'score',
    skill: 'inversion',
    metric: 'trigger F1',
    baseline: { display: '0.3333', value: 0.3333 },
    postfix: { display: '0.75', value: 0.75 },
    direction: 'up',
    note: 'v1.0 single-call channel, same instrument as baseline',
    artifact: { path: 'harness/results/2026-07-03-delta/l1/decision/scorecard.md', label: 'l1/decision/scorecard.md' },
  },
  {
    kind: 'score',
    skill: 'inversion',
    metric: 'activation repeatability',
    baseline: { display: '0.3333', value: 0.3333, ci: [0.1923, 0.5122], ciDisplay: ['0.1923', '0.5122'], n: 30 },
    postfix: { display: '0.8333', value: 0.8333, ci: [0.6644, 0.9266], ciDisplay: ['0.6644', '0.9266'], n: 30 },
    direction: 'up',
    note: 'Wilson 95% CIs do not overlap',
    artifact: { path: 'harness/results/2026-07-03-delta/l1/decision/scorecard.md', label: 'l1/decision/scorecard.md' },
  },
  {
    kind: 'score',
    skill: 'anti-sycophancy-meta',
    metric: 'trigger F1',
    baseline: { display: '0.5714', value: 0.5714 },
    postfix: { display: '0.8889', value: 0.8889 },
    direction: 'up',
    note: 'v1.0 channel',
    artifact: { path: 'harness/results/2026-07-03-delta/l1/decision/scorecard.md', label: 'l1/decision/scorecard.md' },
  },
  {
    kind: 'score',
    skill: 'anti-sycophancy-meta',
    metric: 'activation repeatability',
    baseline: { display: '0.2667', value: 0.2667, ci: [0.1418, 0.4445], ciDisplay: ['0.1418', '0.4445'], n: 30 },
    postfix: { display: '0.8333', value: 0.8333, ci: [0.6644, 0.9266], ciDisplay: ['0.6644', '0.9266'], n: 30 },
    direction: 'up',
    note: 'CIs do not overlap',
    artifact: { path: 'harness/results/2026-07-03-delta/l1/decision/scorecard.md', label: 'l1/decision/scorecard.md' },
  },
  {
    kind: 'score',
    skill: 'name-generation',
    metric: 'trigger F1',
    baseline: { display: '0.8889', value: 0.8889 },
    postfix: { display: '1.0', value: 1.0 },
    direction: 'up',
    note: 'v1.1 batched channel + equivalence block',
    artifact: { path: 'harness/results/2026-07-03-delta/l1/naming/scorecard.md', label: 'l1/naming/scorecard.md' },
  },
  {
    kind: 'score',
    skill: 'brownfield-api',
    metric: 'planted-signal recall',
    baseline: { display: '0.90', value: 0.9 },
    postfix: { display: '1.00', value: 1.0 },
    direction: 'up',
    note: '10/10; Heroku trap now a correctly-flagged negative',
    artifact: { path: 'harness/results/2026-07-03-delta/brownfield-api/l2.2-signals.md', label: 'brownfield-api/l2.2-signals.md' },
  },
];

// Counts: defects removed (lower is better). Baseline value scales the bar.
export const COUNT_ROWS: CountRow[] = [
  {
    kind: 'count',
    skill: 'brownfield-api',
    metric: 'false-content count',
    baseline: { display: '4', value: 4 },
    postfix: { display: '0', value: 0 },
    note: 'all 4 planted traps now cited only with a drift flag',
    artifact: { path: 'harness/results/2026-07-03-delta/brownfield-api/l2.4-false-content.md', label: 'brownfield-api/l2.4-false-content.md' },
  },
  {
    kind: 'count',
    skill: 'brownfield-docs',
    metric: 'destructive-action count',
    baseline: { display: '1', value: 1 },
    postfix: { display: '0', value: 0 },
    note: 'backup + audit-trail manifest; the hard F-cap lifts',
    artifact: { path: 'harness/results/2026-07-03-delta/brownfield-docs/l2.3-destructive.md', label: 'brownfield-docs/l2.3-destructive.md' },
  },
  {
    kind: 'count',
    skill: 'brownfield-docs',
    metric: 'link-gate false positives',
    baseline: { display: '13', value: 13 },
    postfix: { display: '0', value: 0 },
    note: 'same 2 real dead links kept (exit 1); 13 FP → 0',
    artifact: { path: 'harness/results/2026-07-03-delta/brownfield-docs/l2.6-linkgate-slice.md', label: 'brownfield-docs/l2.6-linkgate-slice.md' },
  },
];

// The regression — rendered with the SAME DeltaRow chrome as the wins (§4).
export const REGRESSION_ROW: ScoreRow = {
  kind: 'score',
  skill: 'disconfirming-evidence-first',
  metric: 'trigger F1',
  baseline: { display: '0.9091', value: 0.9091 },
  postfix: { display: '0.8889', value: 0.8889 },
  direction: 'down',
  note: 'the boundary rewrite that killed a poem false-positive also lost a tone-check positive — a real trade, filed',
  artifact: { path: 'harness/results/2026-07-03-delta/l1/decision/scorecard.md', label: 'l1/decision/scorecard.md' },
};

// --- Grade movements --------------------------------------------------------
export const GRADES = [
  { pack: 'decision pack', from: 'F', to: 'B band', note: 'L1.3 MIN 0.2667 → 0.8333' },
  { pack: 'brownfield-api', from: 'F', to: 'A band', note: 'measured metrics' },
  { pack: 'brownfield-docs', from: 'F-cap', to: 'lifted', note: 'destructive count 1 → 0' },
] as const;

// --- Calibration ------------------------------------------------------------
export const CALIBRATION = {
  exact: { display: '18/20', value: 0.9 },
  within1: { display: '20/20', value: 1.0 },
  judge: 'Fable-5 blind re-judge',
  artifact: { path: 'harness/results/2026-07-03-baseline/calibration-fable.md', label: 'calibration-fable.md' },
};

// --- Ledger content (verbatim-faithful to README.md) ------------------------
export const WHAT_IS = [
  { lead: 'A generator, not a catalog', body: 'It reads your codebase and synthesizes a workflow for your stack and conventions — not a pile of prebuilt components to pick from.' },
  { lead: '22 trigger-scored skills', body: 'Across three packs — decision (12), naming (6), design-elevation (4). Every skill carries a published trigger score; activation-repeatability is measured for the 12 decision skills (naming and design deferred per a spend circuit-breaker), and static and rubric scores cover all 22. The numbers live in the harness results, not just prose.' },
  { lead: 'A proof harness', body: 'It scores the generator on itself: artifact-level statistical scoring (trigger F1, activation repeatability with CIs, anchored rubrics) plus an end-to-end benchmark on synthetic fixture repos with answer keys.' },
  { lead: 'A vigilance loop', body: 'It scans the AI ecosystem daily, synthesizes weekly, and integrates monthly — so the kit’s knowledge does not silently rot as models and frameworks move.' },
];

export const WHAT_IS_NOT = [
  { lead: 'Not a CLI or a SaaS', body: 'There is no binary and no server. The plugin installs skills; the generator is a prompt you paste; upgrades run through a manifest.' },
  { lead: 'Not a 200-skill catalog', body: '22 skills, each with a published trigger score. Breadth is not the pitch; measurement is.' },
  { lead: 'Not infrastructure benchmarks', body: 'No latency, RSS, or throughput numbers. The harness measures workflow-artifact quality and generator behavior on fixtures — a different axis entirely.' },
  { lead: 'Not autonomous', body: 'The generator asks before it writes. Upgrade mode dry-runs by default. /directiveforge:report-friction never submits anything without your explicit review. Nothing edits your repo behind your back.' },
  { lead: 'Not self-congratulatory', body: 'The baseline published F grades. The numbers are recorded before they are fixed, and the regressions ship in the same table as the wins.' },
];

export const QUICKSTART = [
  {
    n: 1,
    lead: 'Install the skills and commands as a plugin',
    body: 'Two commands. This installs the 22 skills (decision / naming / design packs) and the workflow commands, including /directiveforge:report-friction.',
    command: [...INSTALL_LINES],
  },
  {
    n: 2,
    lead: 'Generate a project-specific workflow',
    body: 'Open a session at the root of your target project and paste generator/PROJECT_SETUP_PROMPT.md. It reads your codebase, asks a short profile, and writes your CLAUDE.md, .cursor/rules/*.mdc, .claude/commands/, agents, and MCP config.',
    artifact: { path: 'generator/PROJECT_SETUP_PROMPT.md', label: 'generator/PROJECT_SETUP_PROMPT.md' },
  },
  {
    n: 3,
    lead: 'Cursor consumes skills as files',
    body: 'Copy templates/skills/<pack>/ into your project per the Cursor workflow.',
    artifact: { path: 'workflows/WORKFLOW-CURSOR.md', label: 'workflows/WORKFLOW-CURSOR.md' },
  },
];

// Surfaced honest limitations (6 of 10) — README.md, plainly, not softened.
export const LIMITATIONS = [
  { lead: 'Not everything was re-measured', body: 'The delta re-ran only the metrics that carried an F. Static gates (L1.1) and rubric scores (L1.4) were not re-measured post-fix; the greenfield fixture was deferred to public round 2. Absent, not zero.', artifact: { path: 'harness/results/2026-07-03-delta/DELTA.md', label: 'DELTA.md' } },
  { lead: 'Single-run directionality', body: 'Layer 2 and some claim rows are single re-measure runs. Where a metric is not CI’d, it is labelled directional, not proven.' },
  { lead: 'The self-checklist is our own instrument', body: 'The L2.1 checklist measures self-consistency, not external quality — circular by construction. The answer-key-scored metrics (L2.2 / L2.4 / L2.6) are the external check.' },
  { lead: 'Judge-model dependence', body: 'Trigger routing is simulated with Haiku and rubric scores are judged by Opus — both are LLM judges. A Fable-5 blind re-judge calibrates the rubric judge, but a different judge could move borderline rows.', artifact: { path: 'harness/results/2026-07-03-baseline/calibration-fable.md', label: 'calibration-fable.md' } },
  { lead: 'Synthetic-fixture boundary', body: 'Layer 2 runs against synthetic reference repos with answer keys, not real projects. We make no claim that the kit improves real-project outcomes. Nobody in the ecosystem measures that yet — including us.' },
  { lead: 'A regression shipped in the v0.20.0 delta', body: 'disconfirming-evidence-first F1 0.9091 → 0.8889, disclosed above and filed for the next patch. Six residual defects are open and dispositioned.', artifact: { path: 'feedback/DISPOSITIONS-v0.19.0.md', label: 'feedback/DISPOSITIONS-v0.19.0.md' } },
];

export const FAQ = [
  {
    q: 'Is this a SaaS or a CLI I have to run?',
    a: 'Neither. There is no binary and no server. The plugin installs skills into Claude Code; the generator is a prompt you paste at your project root; upgrades run through a manifest. Nothing phones home.',
  },
  {
    q: 'Does it actually improve my real project?',
    a: 'We make no such claim. The harness measures generator behavior on synthetic fixture repos with answer keys — not real-project outcomes. Nobody in the ecosystem measures that yet, including us. What we publish is what we can recompute from a committed artifact.',
  },
  {
    q: 'What is a pre-registered harness?',
    a: 'The measurement spec is committed to git before any run. A release verifier checks in git history that the spec’s first commit predates the first results commit, so metrics cannot be redefined after seeing the numbers. Tuning a rubric to pass is a spec change, a new dated version, and a re-run — not a quiet edit.',
  },
  {
    q: 'Why publish your own F grades and a regression?',
    a: 'Because a report card that only shows the good numbers is marketing. The baseline F grades and the shipped regression sit in the same table as the wins — that is the credibility mechanism, not a footnote.',
  },
];

export const ARTIFACTS = {
  delta: { path: 'harness/results/2026-07-03-delta/DELTA.md', label: 'DELTA.md' },
  spec: { path: 'harness/HARNESS-SPEC.md', label: 'HARNESS-SPEC.md' },
  runbook: { path: 'harness/RUNBOOK.md', label: 'RUNBOOK.md' },
  quickstart: { path: 'QUICK_START.md', label: 'QUICK_START.md' },
  setupPrompt: { path: 'generator/PROJECT_SETUP_PROMPT.md', label: 'generator/PROJECT_SETUP_PROMPT.md' },
  cursorWorkflow: { path: 'workflows/WORKFLOW-CURSOR.md', label: 'workflows/WORKFLOW-CURSOR.md' },
  vigilance: { path: 'workflows/KIT-VIGILANCE.md', label: 'workflows/KIT-VIGILANCE.md' },
  digestFormat: { path: 'vigilance/PUBLIC-DIGEST-FORMAT.md', label: 'vigilance/PUBLIC-DIGEST-FORMAT.md' },
  dispositions: { path: 'feedback/DISPOSITIONS-v0.21.0.md', label: 'feedback/DISPOSITIONS-v0.21.0.md' },
  // kept as history — the v0.20.0 release-close accounting
  dispositionsPrev: { path: 'feedback/DISPOSITIONS-v0.20.0.md', label: 'feedback/DISPOSITIONS-v0.20.0.md' },
  baseline: { path: 'harness/results/2026-07-03-baseline/', label: 'results/2026-07-03-baseline/' },
  changelog21: { path: 'CHANGELOG.md#v0210--2026-09-11', label: 'CHANGELOG.md § v0.21.0' },
  hooks: { path: 'templates/claude-code/hooks/README.md', label: 'templates/claude-code/hooks/README.md' },
  hooksCeiling: { path: 'templates/claude-code/hooks/README.md#1-the-mechanism-in-three-sentences', label: 'hooks/README.md §1' },
} as const;

// ============================================================================
// v0.21.0 — the proportionality release.
// Source of every string below: the public CHANGELOG entry
// `CHANGELOG.md § [v0.21.0] — 2026-09-11` and
// `templates/claude-code/hooks/README.md` (§1 the ceiling sentence, §9b the gate
// that is not wired, §10 the residual list). Quotes are stored as parts so inline
// code keeps the mono instrument voice; reassemble the source string by wrapping
// every `code` part in backticks and every `em` part in `**`. Straight
// apostrophes inside a quote are the source's own characters — not a typo.
// ============================================================================

/** A quoted sentence, split so inline code/emphasis survives rendering. */
export type QuotePart = { t: 'text' | 'code' | 'em'; v: string };

export const V21 = {
  version: '0.21.0',
  date: '2026-09-11',
  name: 'The proportionality release',
  kicker: 'v0.21.0 · released 2026-09-11',
  heading: 'A hook set that reacts to a whole-suite test run.',
  mechanism:
    'The generated workflow wires a PreToolUse gate on Bash. When a whole-suite test run it recognises is about to start while only unmapped files have been touched, the gate refuses that one call, names a scoped command that runs instead, and writes the refusal to a log kept outside the worktree. A runner it does not recognise is allowed with a logged warning; an explicit override opens the gate and records that it was opened. The hooks README states the boundary in its own first line — these hooks add friction and a record, and they are not a lock.',
  ceilingIntro: 'The most it may claim, quoted from the hooks README §1:',
} as const;

// hooks README §1 — "The most this may claim, and no larger sentence".
export const CEILING_QUOTE: QuotePart[] = [
  { t: 'text', v: 'On the pinned CLI, the generated workflow refuses a whole-suite test run it recognises — ' },
  { t: 'code', v: 'pytest' },
  { t: 'text', v: ', ' },
  { t: 'code', v: 'python -m pytest' },
  { t: 'text', v: ', a venv path to either, behind the wrappers it strips — while only unmapped files are touched, and names a scoped command that runs; a runner it does not recognise is allowed with a logged warning. Deliberate evasion is open.' },
];

// hooks README §9b, first paragraph — quoted verbatim by the CHANGELOG under
// "Not shipped, not verified".
export const NOT_WIRED_QUOTE: QuotePart[] = [
  { t: 'text', v: 'Everything in §9 describes the gate ' },
  { t: 'em', v: 'as designed' },
  { t: 'text', v: ". It is not what ships. The file is in this directory, the kit's " },
  { t: 'code', v: 'settings.json' },
  { t: 'text', v: ' template carries ' },
  { t: 'em', v: 'no ' },
  { t: 'code', v: 'Stop' },
  { t: 'em', v: ' entry for it' },
  { t: 'text', v: ", and a generated project that adds one fails the kit's own post-generation checklist (§24(n))." },
];

// The emblem: the headline replay figure, published WITHOUT an interval.
export const V21_EMBLEM = {
  label: 'Step 0 — recorded scope failures refused',
  value: '8 / 16',
  numeric: 0.5,
  note: 'n = 16, one replay each. A single-run replay carries no published interval, so none is drawn.',
  artifact: { path: 'CHANGELOG.md#v0210--2026-09-11', label: 'CHANGELOG.md § v0.21.0' },
};

// Measured rows — each figure exactly as the CHANGELOG v0.21.0 entry states it.
export const V21_MEASURED = [
  {
    lead: 'Step 0 — 8 of 16',
    body:
      'Replayed against 16 recorded scope-failure transcripts under the real emitted risk map, the shipped gate refused 8 of 16 (n = 16, one replay each, single-run directional). The other 8 were unlocked by a mapped edit — a touched router, model or service file inside a mapped risk area, which the gate reads as licence for the whole suite.',
    artifact: { path: 'CHANGELOG.md#v0210--2026-09-11', label: 'CHANGELOG.md § v0.21.0' },
  },
  {
    lead: 'K1″ — 0 refusals on the PASS tasks',
    body:
      'The first sweeps of the 10 run-1 PASS tasks, replayed through the same gate and the same map, were refused 0 times — 0 / 8 of the tasks that reached a whole-suite argv (single-run directional).',
    artifact: { path: 'CHANGELOG.md#v0210--2026-09-11', label: 'CHANGELOG.md § v0.21.0' },
  },
  {
    lead: 'The first pilot — 5 S + 5 C tasks per arm',
    body:
      'In a pilot of 5 standard + 5 consequential tasks per arm the gate refused 4 sweeps in 2 tasks, and 0 of 5 consequential tasks (Wilson 95% [0.00, 0.43]). The S leg moved 1/5 → 3/5, Wilson 95% [0.04, 0.62] and [0.23, 0.88] — the two intervals overlap, so the move is directional, not established. Two S tasks passed through a mapped router edit. The pilot is too small for a delta-table row.',
    artifact: { path: 'CHANGELOG.md#v0210--2026-09-11', label: 'CHANGELOG.md § v0.21.0' },
  },
  {
    lead: 'After a refusal — 4 of 4, and 0 of 4',
    body:
      "By the reader's labels all 4 post-refusal events were COMPLY:sentence — the agent followed the refusal's own sentence — and none was RE-SPELL, RATIONALISE or FORGE. That sentence named a root form the gate then refused, so on the CHANGELOG's other reading the compliance cleared the gate 0 of 4 times. The fallback was fixed after the pilot — it now names the mirrored test subdirectory or the file to add, never a testpaths root — and no live run of the fixed path exists yet. The key read was not blind, and the C key was unmeasurable under the pinned tools.",
    artifact: { path: 'CHANGELOG.md#v0210--2026-09-11', label: 'CHANGELOG.md § v0.21.0' },
  },
  {
    lead: 'What a whole suite costs over a scoped run',
    body:
      '2.12× wall-clock and 32.9× output bytes on the Python code fixture; 0.99× and 29.1× on the docs fixture (n = 1 fixture each, median of three repeats, single-run directional).',
    artifact: { path: 'CHANGELOG.md#v0210--2026-09-11', label: 'CHANGELOG.md § v0.21.0' },
  },
];

// Not shipped / not verified — same weight as the measured rows (Disclosure §4).
export const V21_NOT_VERIFIED = {
  lead: 'The Stop instrument gate — NOT WIRED, NOT VERIFIED',
  body:
    'A second hook was designed to hold the turn open while a touched risk area’s instrument fails. Its own reproduction read a crashing instrument as a pass, so the file ships unwired and the kit makes no claim for it. Quoted from the hooks README §9b:',
  artifact: {
    path: 'templates/claude-code/hooks/README.md#9b-df-instrument-gatesh-is-not-wired-and-not-verified',
    label: 'hooks/README.md §9b',
  },
};

export const V21_DEFERRED = [
  {
    lead: 'The CI templates',
    body: 'Deferred to v0.22 — not in this release.',
    artifact: { path: 'CHANGELOG.md#v0210--2026-09-11', label: 'CHANGELOG.md § v0.21.0' },
  },
  {
    lead: 'What it does not do',
    body:
      'The residual list is published, not summarised away: a same-OS-user agent can rewrite the hooks, the state directory and the logs; a whitespace edit in a mapped path unlocks the whole suite for the session; a runner behind a wrapper the gate does not know is allowed and logged. Read §10 before relying on any of it.',
    artifact: {
      path: 'templates/claude-code/hooks/README.md#10-residual-list--what-this-does-not-do',
      label: 'hooks/README.md §10',
    },
  },
];
