/**
 * IndexNow submitter for directiveforge.com.
 *
 * Pings the shared IndexNow endpoint (fans out to Bing, Yandex, Seznam, Naver,
 * Yep) with the site's current URL set, so a fresh deploy is discovered in
 * minutes instead of waiting on an organic crawl. Called by the CI trigger in
 * .github/workflows/indexnow.yml after every successful production deploy, and
 * runnable by hand via `npm run indexnow`.
 *
 * The key is PUBLIC by design — it is published at KEY_LOCATION and only proves
 * that whoever submits also controls the host. There is no secret, so this needs
 * no repository secrets to run in CI.
 *
 * Canonical host is www — production serves www and the apex 308-redirects to
 * it, so every submitted URL is forced onto www regardless of what the live
 * sitemap currently says (belt-and-suspenders across the apex→www transition).
 *
 * Usage:
 *   node scripts/indexnow-submit.mjs                      # submit every sitemap URL
 *   node scripts/indexnow-submit.mjs --dry-run            # print the payload, POST nothing
 *   node scripts/indexnow-submit.mjs https://www.directiveforge.com/  # submit explicit URLs
 */

const HOST = 'www.directiveforge.com';
const KEY = 'da2e66428b193eb09cdbec284de9c097';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP = `https://${HOST}/sitemap-index.xml`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const explicitUrls = args.filter((a) => a.startsWith('http'));

/** Pull every <loc> out of a sitemap or sitemap index (recurses into an index). */
async function collectFromSitemap(url, seen = new Set()) {
  if (seen.has(url)) return [];
  seen.add(url);
  let xml;
  try {
    const res = await fetch(url, { headers: { 'user-agent': 'directiveforge-indexnow' } });
    if (!res.ok) return [];
    xml = await res.text();
  } catch {
    return [];
  }
  const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  if (!/<sitemapindex/i.test(xml)) return locs; // a leaf sitemap — locs are pages
  const nested = await Promise.all(locs.map((l) => collectFromSitemap(l, seen)));
  return nested.flat();
}

/** Force every URL onto the canonical host; drop off-host and duplicate URLs. */
function normalize(urls) {
  const out = new Set();
  for (const u of urls) {
    try {
      const { pathname, search } = new URL(u);
      out.add(`https://${HOST}${pathname}${search}`);
    } catch {
      /* skip unparseable */
    }
  }
  return [...out];
}

const raw = explicitUrls.length ? explicitUrls : await collectFromSitemap(SITEMAP);
let urlList = normalize(raw);
if (urlList.length === 0) urlList = [`https://${HOST}/`]; // never submit an empty set

const payload = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList };

console.log(`IndexNow → ${ENDPOINT}`);
console.log(`  host        ${HOST}`);
console.log(`  keyLocation ${KEY_LOCATION}`);
console.log(`  urls        ${urlList.length}`);
urlList.forEach((u) => console.log(`    - ${u}`));

if (dryRun) {
  console.log('\n--dry-run: nothing submitted.');
  process.exit(0);
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
const body = (await res.text()).trim();
console.log(`\nHTTP ${res.status} ${res.statusText}`);
if (body) console.log(body);

// 200 OK = accepted; 202 Accepted = received, key validation pending. Both pass.
if (res.status === 200 || res.status === 202) {
  console.log('✓ IndexNow accepted the submission.');
  process.exit(0);
}
console.error('✗ IndexNow rejected the submission.');
process.exit(1);
