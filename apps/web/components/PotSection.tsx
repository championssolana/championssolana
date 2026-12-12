import type { Club } from "@champions/core";
import type { MarketSnapshot } from "@/lib/market";
import { ClubCard } from "./ClubCard";

export function PotSection({
  pot, clubs, market,
}: { pot: number; clubs: Club[]; market: Record<string, MarketSnapshot> }) {
  return (
    <section className="pot">
      <header className="pothead">
        <h3>POT {pot}</h3>
        <div className="ln" />
        <span>{clubs.length} clubs</span>
      </header>
      <div className="grid">
        {clubs.map((c) => <ClubCard key={c.id} club={c} market={market[c.id]} />)}
      </div>
    </section>
  );
}
