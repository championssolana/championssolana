import { CREST_PATTERNS, monogramSvg, patternForTicker } from "@champions/core";
import { BRANDING } from "./branding";
import { CLUBS, CLUBS_PER_POT, CLUB_COUNT } from "./clubs";
import { SEASON } from "./season";
import { isTradeable } from "./selectors";

/**
 * CHAMPIONS — config guard. Run before every deploy: `pnpm validate`.
 *
 * clubs.ts is edited by hand, under time pressure, after late kick-offs. That
 * is exactly when a duplicate ticker or a live flag on a token with no address
 * gets committed. This exits non-zero so the deploy stops instead.
 */

const errors: string[] = [];
const warnings: string[] = [];
const fail = (m: string) => errors.push(m);
const warn = (m: string) => warnings.push(m);

/* structure */
if (CLUBS.length !== CLUB_COUNT) fail(`expected ${CLUB_COUNT} clubs, found ${CLUBS.length}`);

for (const pot of [1, 2, 3, 4] as const) {
  const inPot = CLUBS.filter((c) => c.pot === pot);
  if (inPot.length !== CLUBS_PER_POT) {
    fail(`pot ${pot} has ${inPot.length} clubs, expected ${CLUBS_PER_POT}`);
  }
  const orders = inPot.map((c) => c.season.order).sort((a, b) => a - b).join(",");
  const expected = Array.from({ length: inPot.length }, (_, i) => i + 1).join(",");
  if (orders !== expected) fail(`pot ${pot} display order is not 1..${inPot.length}: [${orders}]`);
}

/* uniqueness */
function seen<K>(items: K[], label: string) {
  const counts = new Map<K, number>();
  for (const i of items) counts.set(i, (counts.get(i) ?? 0) + 1);
  for (const [v, n] of counts) if (n > 1) fail(`duplicate ${label}: "${String(v)}" ×${n}`);
}
seen(CLUBS.map((c) => c.id), "club id");
seen(CLUBS.map((c) => c.ticker.toUpperCase()), "ticker");

/* per club */
const HEX = /^#[0-9A-Fa-f]{6}$/;
const SLUG = /^[a-z0-9-]+$/;
const TICKER = /^[A-Z0-9]{2,4}$/;

for (const club of CLUBS) {
  const at = `[${club.id}]`;
  if (!SLUG.test(club.id)) fail(`${at} id must be lowercase kebab-case`);
  if (!TICKER.test(club.ticker)) fail(`${at} ticker "${club.ticker}" must be 2-4 uppercase chars`);
  if (!HEX.test(club.colors.primary)) fail(`${at} primary colour is not 6-digit hex`);
  if (!HEX.test(club.colors.secondary)) fail(`${at} secondary colour is not 6-digit hex`);
  if (!HEX.test(club.ink)) fail(`${at} ink is not 6-digit hex`);

  // The rules that protect the live/paid distinction.
  if (club.flags.tokenLive && !club.token.address) {
    fail(`${at} tokenLive is true but token.address is null — BUY would go nowhere`);
  }
  if (club.flags.tokenLive && !club.links.buy) {
    warn(`${at} is live but has no buy link`);
  }
  if (club.flags.dexPaid && !club.flags.tokenLive) {
    warn(`${at} dexPaid is true but the token is not live yet`);
  }
  if (club.token.address && !club.flags.tokenLive) {
    warn(`${at} has an address but tokenLive is false — deliberate?`);
  }

  const haystack = `${club.name} ${club.city}`.toLowerCase();
  for (const term of BRANDING.forbiddenTerms) {
    if (haystack.includes(term.toLowerCase())) fail(`${at} copy contains forbidden term "${term}"`);
  }
}

/* season */
const champions = CLUBS.filter((c) => c.season.status === "CHAMPION");
if (champions.length > 1) fail(`${champions.length} clubs marked CHAMPION — there can only be one`);

/* crest fallback smoke test */
const patterns = new Set(CLUBS.map((c) => c.crest.pattern ?? patternForTicker(c.ticker)));
for (const club of CLUBS) {
  const svg = monogramSvg({
    ticker: club.ticker,
    primary: club.colors.primary,
    secondary: club.colors.secondary,
    ink: club.ink,
    ...(club.crest.pattern ? { pattern: club.crest.pattern } : {}),
  });
  if (!svg.startsWith("<svg") || !svg.includes(club.ticker)) {
    fail(`${club.id} fallback mark generation produced unusable SVG`);
  }
}

/* report */
console.log("");
console.log("  CHAMPIONS — config check");
console.log("  ────────────────────────────────────");
console.log(`  clubs            ${CLUBS.length}  (${CLUBS_PER_POT} per pot × 4)`);
console.log(`  tradeable        ${CLUBS.filter(isTradeable).length}`);
console.log(`  fallback marks   ${patterns.size} of ${CREST_PATTERNS.length} patterns in use`);
console.log(`  season           ${SEASON.label} · ${SEASON.stage}`);
console.log("");
for (const w of warnings) console.log(`  warn   ${w}`);
for (const e of errors) console.log(`  ERROR  ${e}`);
if (errors.length > 0) {
  console.log(`\n  ${errors.length} error(s). Config is not safe to deploy.\n`);
  process.exit(1);
}
console.log(`  OK${warnings.length ? ` (${warnings.length} warning(s))` : ""}\n`);
