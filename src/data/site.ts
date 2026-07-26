// ============================================================================
// Single source of truth for every fact rendered on the page.
// Each value here traces to a row in NOTES-GROUNDTRUTH.md → a committed artifact
// in github.com/directiveforge/directiveforge. Truth-trace gate (§16.7) reads this.
// ============================================================================

export const REPO = 'directiveforge/directiveforge';
export const REPO_URL = `https://github.com/${REPO}`;
export const BLOB = `${REPO_URL}/blob/main/`;

export const VERSION = '0.20.0';
export const RELEASE_DATE = '2026-07-03';

export const INSTALL_LINES = [
  'claude plugin marketplace add directiveforge/directiveforge',
  'claude plugin install directiveforge',
] as const;
export const INSTALL_ONELINE =
  'claude plugin marketplace add directiveforge/directiveforge && claude plugin install directiveforge';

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
  { lead: 'A regression shipped this release', body: 'disconfirming-evidence-first F1 0.9091 → 0.8889, disclosed above and filed for the next patch. Six residual defects are open and dispositioned.', artifact: { path: 'feedback/DISPOSITIONS-v0.19.0.md', label: 'feedback/DISPOSITIONS-v0.19.0.md' } },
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
  dispositions: { path: 'feedback/DISPOSITIONS-v0.20.0.md', label: 'feedback/DISPOSITIONS-v0.20.0.md' },
  baseline: { path: 'harness/results/2026-07-03-baseline/', label: 'results/2026-07-03-baseline/' },
} as const;
