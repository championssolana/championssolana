import { LIVE_STATUSES, type Club, type Pot } from "@champions/core";
import { BRANDING } from "./branding";
import { CLUBS } from "./clubs";
import { remainingHeadline } from "./season";

/**
 * CHAMPIONS — the only way the frontend reads club data.
 *
 * Components call these rather than filtering CLUBS themselves, so a rule like
 * "an unpaid DEX profile must not affect anything" is enforced in one place and
 * cannot quietly drift back into the UI six weeks from now.
 */

const BY_ID = new Map(CLUBS.map((c) => [c.id, c]));
const BY_TICKER = new Map(CLUBS.map((c) => [c.ticker.toUpperCase(), c]));

export function getClub(id: string): Club | undefined {
  return BY_ID.get(id);
}
export function getClubByTicker(ticker: string): Club | undefined {
  return BY_TICKER.get(ticker.toUpperCase());
}
export function allClubs(): readonly Club[] {
  return CLUBS;
}

export function clubsInPot(pot: Pot): Club[] {
  return CLUBS.filter((c) => c.pot === pot).sort((a, b) => a.season.order - b.season.order);
}
export function clubsByPot(): Array<{ pot: Pot; clubs: Club[] }> {
  return ([1, 2, 3, 4] as Pot[]).map((pot) => ({ pot, clubs: clubsInPot(pot) }));
}

/* --- season progression: computed, never typed by hand --- */

export function remainingClubs(): Club[] {
  return CLUBS.filter((c) => LIVE_STATUSES.includes(c.season.status));
}
export function remainingCount(): number {
  return remainingClubs().length;
}
export function seasonHeadline(): string {
  return remainingHeadline(remainingCount());
}
export function isEliminated(club: Club): boolean {
  return club.season.status === "ELIMINATED";
}

/* --- trading state --- */

/**
 * Whether BUY works. Note what is NOT in this expression: dexPaid.
 *
 * A club without a paid DEX profile is fully live and fully tradeable. The only
 * difference is a small badge that isn't there.
 */
export function isTradeable(club: Club): boolean {
  return club.flags.tokenLive && club.token.address !== null;
}

/** Cosmetic badge only. Must never gate anything. */
export function showsVerifiedBadge(club: Club): boolean {
  return club.flags.dexPaid;
}

export function tradeableClubs(): Club[] {
  return CLUBS.filter(isTradeable);
}

/** Public path for a club's logo file, or null when none is configured. */
export function crestPath(club: Club): string | null {
  if (!BRANDING.useLogoFiles) return null;
  return `/crests/${club.crest.file ?? `${club.id}.svg`}`;
}

export function explorerUrl(club: Club, explorerBase: string): string | null {
  if (club.links.explorer) return club.links.explorer;
  if (!club.token.address) return null;
  return `${explorerBase.replace(/\/$/, "")}/token/${club.token.address}`;
}
