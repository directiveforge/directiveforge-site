// Extract metrics from the self-hosted variable fonts so we can author a
// metric-adjusted fallback @font-face (goal: zero CLS on font swap).
// Fallback baselines: Arial (sans) and Courier New (mono) — the near-universal
// system fonts the browser actually paints before the web font loads.
import { openSync } from 'fontkit';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

// Well-known fallback metrics (unitsPerEm-normalized), from the fonts' own tables.
const FALLBACK = {
  arial: { unitsPerEm: 2048, ascent: 1854, descent: 434, lineGap: 67, xAvg: 904 },
  courier: { unitsPerEm: 2048, ascent: 1705, descent: 615, lineGap: 0, xAvg: 1229 },
};

function report(file, fallbackKey) {
  const font = openSync(resolve(root, file));
  const upm = font.unitsPerEm;
  const os2 = font['OS/2'];
  const hhea = font.hhea;
  // Prefer OS/2 typo metrics (what CSS metric overrides map to); fall back to hhea.
  const ascent = (os2 && os2.typoAscender) || hhea.ascent;
  const descent = (os2 && os2.typoDescender) || hhea.descent;
  const lineGap = (os2 && os2.typoLineGap) ?? hhea.lineGap;
  const xAvg = os2 ? os2.xAvgCharWidth : null;

  const fb = FALLBACK[fallbackKey];
  // size-adjust: scale the fallback so its average advance matches the web font's,
  // keeping horizontal box identical -> no reflow.
  const webAvgNorm = (xAvg ?? upm * 0.5) / upm;
  const fbAvgNorm = fb.xAvg / fb.unitsPerEm;
  const sizeAdjust = webAvgNorm / fbAvgNorm;

  // metric overrides are expressed relative to the ADJUSTED em, i.e. divide by
  // (upm * sizeAdjust) so the fallback's line box equals the web font's.
  const ascentOverride = ascent / upm / sizeAdjust;
  const descentOverride = Math.abs(descent) / upm / sizeAdjust;
  const lineGapOverride = lineGap / upm / sizeAdjust;

  console.log(`\n=== ${file} (fallback: ${fallbackKey}) ===`);
  console.log(`postscriptName: ${font.postscriptName}`);
  console.log(`unitsPerEm: ${upm}  ascent: ${ascent}  descent: ${descent}  lineGap: ${lineGap}  xAvg: ${xAvg}`);
  console.log(`size-adjust: ${(sizeAdjust * 100).toFixed(2)}%`);
  console.log(`ascent-override: ${(ascentOverride * 100).toFixed(2)}%`);
  console.log(`descent-override: ${(descentOverride * 100).toFixed(2)}%`);
  console.log(`line-gap-override: ${(lineGapOverride * 100).toFixed(2)}%`);
}

report('public/fonts/instrument-sans-var.woff2', 'arial');
report('public/fonts/jetbrains-mono-var.woff2', 'courier');
