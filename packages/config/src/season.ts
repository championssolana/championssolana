/**
 * CHAMPIONS — season progression.
 * "24 CLUBS REMAIN" is computed from club statuses, never typed by hand.
 */
export type SeasonStage =
  | "LEAGUE_PHASE" | "PLAYOFF" | "ROUND_OF_16"
  | "QUARTER_FINAL" | "SEMI_FINAL" | "FINAL" | "COMPLETE";

export const SEASON = {
  label: "2026/27",
  stage: "LEAGUE_PHASE" as SeasonStage,
  championClubId: null as string | null,
  /** The worker's heartbeat. The countdown is rendered against this. */
  burnIntervalHours: 6,
} as const;

export function remainingHeadline(remaining: number): string {
  if (remaining <= 1) return "2027 CHAMPION";
  if (remaining === 2) return "2 CLUBS. ONE CHAMPION.";
  return `${remaining} CLUBS REMAIN`;
}
