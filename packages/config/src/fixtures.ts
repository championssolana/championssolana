import type { Club } from "@champions/core";

/**
 * CHAMPIONS — fixtures.
 * A flat config list on purpose: a sports-data backend is not an MVP
 * requirement and would be a recurring cost and a recurring chore for one
 * person. This is a paste job a few times a season.
 */
export interface Fixture {
  id: string;
  kickoff: string;          // ISO 8601 with timezone
  homeClubId: Club["id"];
  awayClubId: Club["id"];
  matchday: number;
  /** Cosmetic only — never touches token accounting. */
  result: { home: number; away: number } | null;
}

/** Empty until the calendar is published. Matchday hides itself when empty. */
export const FIXTURES: readonly Fixture[] = [];
