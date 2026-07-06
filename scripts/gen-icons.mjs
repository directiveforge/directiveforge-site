// Generates the DirectiveForge favicon/icon set from the drawn error-bar mark.
// Run: fnm exec --using=22 -- node scripts/gen-icons.mjs
// The mark IS the concept: horizontal bar + two end-caps (ink), measured point (ember).
// Colors are hardcoded — favicons cannot read CSS vars.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(__dirname, '..', 'public');

const INK = '#12100E'; // bar + caps (near-black warm)
const EMBER = '#C2531F'; // the measured point
const PAPER = '#FAFAF9'; // solid background where needed

// The mark on a 24×24 reference grid. `pad` adds breathing room around it by
// expanding the viewBox symmetrically (keeps stroke-width 1.75 exactly as specced).
// `transparent` toggles a solid PAPER background fill (for maskable / apple icons).
function markSVG({ pad = 4, transparent = true } = {}) {
  const min = -pad;
  const span = 24 + pad * 2;
  const bg = transparent
    ? ''
    : `<rect x="${min}" y="${min}" width="${span}" height="${span}" fill="${PAPER}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${min} ${min} ${span} ${span}" fill="none">
  ${bg}
  <line x1="3" y1="12" x2="21" y2="12" stroke="${INK}" stroke-width="1.75" stroke-linecap="round"/>
  <line x1="3" y1="7" x2="3" y2="17" stroke="${INK}" stroke-width="1.75" stroke-linecap="round"/>
  <line x1="21" y1="7" x2="21" y2="17" stroke="${INK}" stroke-width="1.75" stroke-linecap="round"/>
  <circle cx="15" cy="12" r="3.1" fill="${EMBER}"/>
</svg>`;
}

// Transparent-background mark, tight-ish padding — for standalone favicon PNGs.
async function renderTransparent(size, pad = 4) {
  const svg = markSVG({ pad, transparent: true });
  return sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
}

// Mark on solid PAPER, with a large safe-zone so the mark survives corner-masking.
// The mark occupies ~`markFraction` of the canvas, centered; the rest is PAPER.
async function renderOnPaper(size, markFraction) {
  const markPx = Math.round(size * markFraction);
  // Zero extra pad here — the safe-zone margin comes from markFraction < 1.
  const svg = markSVG({ pad: 0, transparent: true });
  const mark = await sharp(Buffer.from(svg)).resize(markPx, markPx).png().toBuffer();
  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: PAPER,
    },
  })
    .composite([{ input: mark, gravity: 'centre' }])
    .png()
    .toBuffer();
}

// Build a valid multi-size .ico from PNG-compressed entries (ICO spec allows PNG
// payloads; every modern browser supports them). No external dependency needed.
function buildIco(pngs) {
  // pngs: [{ size, buffer }]
  const count = pngs.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: 1 = icon
  header.writeUInt16LE(count, 4);

  const dirSize = 16 * count;
  let offset = 6 + dirSize;
  const dir = Buffer.alloc(dirSize);
  const bodies = [];

  pngs.forEach((p, i) => {
    const b = i * 16;
    // width/height: 0 means 256; our sizes (16,32) fit in a byte directly.
    dir.writeUInt8(p.size >= 256 ? 0 : p.size, b + 0);
    dir.writeUInt8(p.size >= 256 ? 0 : p.size, b + 1);
    dir.writeUInt8(0, b + 2); // color palette
    dir.writeUInt8(0, b + 3); // reserved
    dir.writeUInt16LE(1, b + 4); // color planes
    dir.writeUInt16LE(32, b + 6); // bits per pixel
    dir.writeUInt32LE(p.buffer.length, b + 8); // size of image data
    dir.writeUInt32LE(offset, b + 12); // offset of image data
    offset += p.buffer.length;
    bodies.push(p.buffer);
  });

  return Buffer.concat([header, dir, ...bodies]);
}

async function main() {
  const outputs = [];

  // 1. favicon-32.png + favicon-16.png (transparent)
  const png32 = await renderTransparent(32, 4);
  const png16 = await renderTransparent(16, 3); // slightly tighter pad so the mark reads at 16px
  await writeFile(join(PUBLIC, 'favicon-32.png'), png32);
  await writeFile(join(PUBLIC, 'favicon-16.png'), png16);
  outputs.push('favicon-32.png', 'favicon-16.png');

  // 2. favicon.ico (16 + 32, PNG-compressed entries)
  const ico = buildIco([
    { size: 16, buffer: png16 },
    { size: 32, buffer: png32 },
  ]);
  await writeFile(join(PUBLIC, 'favicon.ico'), ico);
  outputs.push('favicon.ico');

  // 3. apple-touch-icon.png — 180×180, solid PAPER, mark ~57% (well inside Apple's mask).
  const apple = await renderOnPaper(180, 0.57);
  await writeFile(join(PUBLIC, 'apple-touch-icon.png'), apple);
  outputs.push('apple-touch-icon.png');

  // 4. Maskable PWA icons — 192 & 512, solid PAPER, mark ~62% → leaves ~80% safe-zone.
  const icon192 = await renderOnPaper(192, 0.62);
  const icon512 = await renderOnPaper(512, 0.62);
  await writeFile(join(PUBLIC, 'icon-192.png'), icon192);
  await writeFile(join(PUBLIC, 'icon-512.png'), icon512);
  outputs.push('icon-192.png', 'icon-512.png');

  console.log('Generated:', outputs.join(', '));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
