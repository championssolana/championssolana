"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Counts down to the next scheduled burn.
 *
 * `nextRunAt` comes from the server. If the worker is paused the server sends
 * null and this renders "Paused" — a countdown to an event that is not coming
 * would be the one lie that undoes the rest of the site.
 */
export function NextBurnCountdown({ nextRunAt }: { nextRunAt: string | null }) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    if (!nextRunAt) return;
    const target = new Date(nextRunAt).getTime();
    if (Number.isNaN(target)) return;
    const tick = () => setRemaining(Math.max(0, target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [nextRunAt]);

  if (!nextRunAt) return <div className="clock clock-flat">Paused</div>;

  if (remaining === null) {
    // Server render and pre-hydration: fixed-width placeholder so nothing
    // shifts when the real value arrives.
    return (
      <div className="clock" suppressHydrationWarning>
        --<small>h</small> --<small>m</small> --<small>s</small>
      </div>
    );
  }
  if (remaining === 0) return <div className="clock">Burning…</div>;

  const h = Math.floor(remaining / 3_600_000);
  const m = Math.floor((remaining % 3_600_000) / 60_000);
  const s = Math.floor((remaining % 60_000) / 1000);
  return (
    <div className="clock" suppressHydrationWarning>
      {pad(h)}<small>h</small> {pad(m)}<small>m</small> {pad(s)}<small>s</small>
    </div>
  );
}
