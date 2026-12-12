import type { CounterState, PublicStats } from "@champions/core";
import { compactNumber, usd } from "@/lib/format";

/** Every counter carries its own state. There is no code path that renders a
 *  figure the backend could not supply — an unavailable counter shows a dash,
 *  never a zero that reads like a real measurement. */
export function Counter({
  label, value, state, gold = false,
}: { label: string; value: string; state: CounterState; gold?: boolean }) {
  return (
    <div className={gold ? "st st-gold" : "st"}>
      <dt>{label}</dt>
      <dd data-state={state}>{state === "live" ? value : "—"}</dd>
    </div>
  );
}

export function CounterRow({ stats }: { stats: PublicStats }) {
  const s = stats.state;
  return (
    <dl className="stats">
      <Counter label="Total club fees" state={s} value={usd(stats.totalCreatorFeesUsd, { compact: true })} />
      <Counter label="Total buyback" state={s} value={usd(stats.totalBuybackUsd, { compact: true })} />
      <Counter label="$CHAMP burned" state={s} gold value={compactNumber(Number(stats.totalChampBurned))} />
      <Counter label="Burn events" state={s} value={String(stats.buybackEvents)} />
    </dl>
  );
}
