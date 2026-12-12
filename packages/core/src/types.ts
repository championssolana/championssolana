/**
 * CHAMPIONS — shared domain types.
 *
 * Two rules govern everything here:
 *   1. Money is bigint base units (lamports / token raw). Never float.
 *   2. What was *intended* is a different field from what actually happened.
 */

export type Pot = 1 | 2 | 3 | 4;

export type CompetitionStatus =
  | "ACTIVE" | "QUALIFIED" | "PLAYOFF" | "ROUND_OF_16"
  | "QUARTER_FINAL" | "SEMI_FINAL" | "FINAL" | "CHAMPION" | "ELIMINATED";

/** Statuses that still count towards "N CLUBS REMAIN". */
export const LIVE_STATUSES: readonly CompetitionStatus[] = [
  "ACTIVE", "QUALIFIED", "PLAYOFF", "ROUND_OF_16",
  "QUARTER_FINAL", "SEMI_FINAL", "FINAL", "CHAMPION",
];

export type CrestPatternName = "stripes" | "hoops" | "halves" | "sash" | "chevron" | "solid";

export interface ClubCrest {
  /**
   * "logo"     — a real file at /crests/<id>.svg|png, supplied by the project.
   * "monogram" — generated from the club's colours and kit pattern.
   * The UI falls back to the monogram whenever a logo file is missing, so a
   * club is never a broken image.
   */
  mode: "logo" | "monogram";
  /** Filename under /public/crests. Defaults to "<id>.svg". */
  file?: string;
  /** Kit pattern for the generated fallback mark. */
  pattern?: CrestPatternName;
}

export interface Club {
  /** URL slug. Once public, never changes. */
  id: string;
  name: string;
  city: string;
  /** ISO 3166-1 alpha-2. */
  country: string;
  /** 2-4 chars, unique across all clubs. */
  ticker: string;
  pot: Pot;
  colors: { primary: string; secondary: string };
  /** Text colour that stays legible on `colors.primary`. */
  ink: string;
  crest: ClubCrest;
  token: {
    address: string | null;
    decimals: number;
    pairAddress: string | null;
    launchedAt: string | null;
  };
  links: { buy: string | null; dex: string | null; explorer: string | null; x: string | null };
  flags: {
    /** Deployed and tradeable. Drives whether BUY works. */
    tokenLive: boolean;
    /** Paid DEX profile. COSMETIC ONLY — must never gate trading or dim a card. */
    dexPaid: boolean;
    featured: boolean;
  };
  season: { status: CompetitionStatus; order: number; note: string | null };
}

/* ---------------- money pipeline ---------------- */

export type ClaimRunState = "PENDING" | "CONFIRMED" | "FAILED";

export interface ClaimRun {
  id: number;
  intentKey: string;
  signature: string | null;
  state: ClaimRunState;
  lamportsRaw: bigint | null;
  networkFeeRaw: bigint | null;
  attempts: number;
  startedAt: string;
  confirmedAt: string | null;
}

export interface FeeEvent {
  id: number;
  claimRunId: number;
  /** NULL by default: one creator vault means a claim arrives undifferentiated. */
  clubId: string | null;
  signature: string;
  slot: number;
  assetMint: string;
  amountRaw: bigint;
  usdAtDetect: number | null;
  detectedAt: string;
  cycleId: number | null;
}

export type CycleState =
  | "DETECTED" | "ALLOCATED"
  | "BUYBACK_PENDING" | "BUYBACK_CONFIRMED"
  | "BURN_PENDING" | "BURN_CONFIRMED"
  | "TREASURY_CONFIRMED" | "COMPLETED"
  | "ROLLED_FORWARD" | "FAILED_NEEDS_REVIEW";

export const TERMINAL_CYCLE_STATES: readonly CycleState[] = [
  "COMPLETED", "ROLLED_FORWARD", "FAILED_NEEDS_REVIEW",
];

export interface BuybackCycle {
  id: number;
  seq: number;
  state: CycleState;
  feesRaw: bigint;
  feesUsd: number | null;
  buybackRaw: bigint;
  treasuryRaw: bigint;
  swapInRaw: bigint | null;
  champReceivedRaw: bigint | null;
  champBurnedRaw: bigint | null;
  treasurySentRaw: bigint | null;
  networkFeeRaw: bigint | null;
  effectivePrice: number | null;
  swapSig: string | null;
  burnSig: string | null;
  treasurySig: string | null;
  attempts: number;
  lastError: string | null;
  idempotencyKey: string;
  dryRun: boolean;
  createdAt: string;
  completedAt: string | null;
}

/* ---------------- public surface ---------------- */

/** Every figure on the site carries its own state. No code path prints a
 *  number the backend could not supply. */
export type CounterState = "live" | "loading" | "unavailable" | "placeholder";

export interface PublicStats {
  state: CounterState;
  totalCreatorFeesUsd: number;
  totalBuybackUsd: number;
  /** String: CHAMP supply exceeds Number.MAX_SAFE_INTEGER at 6 decimals. */
  totalChampBurned: string;
  buybackEvents: number;
  treasuryGeneratedUsd: number;
  nextRunAt: string | null;
  lastBurnAt: string | null;
  pendingFeesUsd: number;
  lastCycleState: CycleState | null;
  dataAsOf: string;
}
