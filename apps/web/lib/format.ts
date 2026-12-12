/** Display formatters. Every one handles null, because null is normal until
 *  the tokens are deployed and the first burn has run. */

export const DASH = "—";

export function compactNumber(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return DASH;
  for (const [t, s] of [[1e12, "T"], [1e9, "B"], [1e6, "M"], [1e3, "K"]] as Array<[number, string]>) {
    if (Math.abs(v) >= t) return (v / t).toFixed(2).replace(/\.00$/, "") + s;
  }
  return v.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

export function usd(v: number | null | undefined, opts?: { compact?: boolean }): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return DASH;
  if (opts?.compact && Math.abs(v) >= 1000) return "$" + compactNumber(v);
  return v.toLocaleString("en-US", {
    style: "currency", currency: "USD",
    maximumFractionDigits: Math.abs(v) < 1 ? 6 : Math.abs(v) < 100 ? 2 : 0,
  });
}

export function percent(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return DASH;
  return `${v > 0 ? "+" : ""}${v.toFixed(2)}%`;
}

/** Addresses are long. Show enough of both ends to verify at a glance. */
export function shortAddress(a: string | null, lead = 6, tail = 6): string {
  if (!a) return DASH;
  return a.length <= lead + tail + 3 ? a : `${a.slice(0, lead)}…${a.slice(-tail)}`;
}

export function isoToUtc(iso: string | null): string {
  if (!iso) return DASH;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? DASH : d.toISOString().replace("T", " ").slice(0, 16) + " UTC";
}
