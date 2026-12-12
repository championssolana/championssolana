import type { CounterState, CycleState, PublicStats } from "@champions/core";
import { SEASON } from "@champions/config";

/**
 * CHAMPIONS — public counters.
 *
 * The site holds a SELECT-only database role; the worker is the only process
 * that can change a number here. Until DATABASE_URL is set and the worker has
 * run, this returns an explicit `placeholder` state. It never returns zeros
 * dressed up as real figures.
 */

const HOURS = SEASON.burnIntervalHours;

/** Next boundary on the worker's schedule. The countdown renders against this,
 *  not against the browser guessing "last burn plus six hours". */
export function nextScheduledRun(from: Date = new Date()): Date {
  const next = new Date(from);
  next.setUTCHours(Math.floor(from.getUTCHours() / HOURS) * HOURS + HOURS, 0, 0, 0);
  return next;
}

export function emptyStats(state: CounterState = "placeholder"): PublicStats {
  return {
    state,
    totalCreatorFeesUsd: 0,
    totalBuybackUsd: 0,
    totalChampBurned: "0",
    buybackEvents: 0,
    treasuryGeneratedUsd: 0,
    nextRunAt: nextScheduledRun().toISOString(),
    lastBurnAt: null,
    pendingFeesUsd: 0,
    lastCycleState: null,
    dataAsOf: new Date().toISOString(),
  };
}

export async function getPublicStats(): Promise<PublicStats> {
  if (!process.env.DATABASE_URL || process.env.STATS_MODE !== "live") {
    return emptyStats("placeholder");
  }
  // Becomes one query against v_public_stats when the worker ships (Phase 5).
  // The view already excludes dry runs, so no caller here can forget to.
  return emptyStats("unavailable");
}

export interface BurnCycleView {
  seq: number;
  feesUsd: number | null;
  buybackUsd: number | null;
  champPurchased: string | null;
  champBurned: string | null;
  swapSig: string | null;
  burnSig: string | null;
  treasurySig: string | null;
  completedAt: string | null;
  state: CycleState | null;
}

export async function getBurnHistory(): Promise<{ cycles: BurnCycleView[]; state: CounterState }> {
  if (!process.env.DATABASE_URL || process.env.STATS_MODE !== "live") {
    return { cycles: [], state: "placeholder" };
  }
  return { cycles: [], state: "unavailable" };
}
