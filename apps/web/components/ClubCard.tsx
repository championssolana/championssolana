import Link from "next/link";
import type { Club } from "@champions/core";
import { isEliminated, isTradeable, showsVerifiedBadge } from "@champions/config";
import type { MarketSnapshot } from "@/lib/market";
import { usd, percent } from "@/lib/format";
import { Crest } from "./Crest";

/**
 * One club.
 *
 * Note what does NOT appear: dexPaid never dims the card, never disables BUY,
 * never adds a "coming soon". That rule lives in isTradeable(); this component
 * only obeys it.
 *
 * Before launch the two data slots show the club's home city and draw status
 * rather than a pair of dashes. A grid of 36 cards reading "—" looks broken
 * however honest it is; real information does not.
 */
export function ClubCard({ club, market }: { club: Club; market?: MarketSnapshot | undefined }) {
  const tradeable = isTradeable(club);
  const out = isEliminated(club);
  const hasMarket = market?.marketCap != null || market?.change24h != null;

  return (
    <article className="club" data-out={out} style={{ ["--c" as string]: club.colors.primary }}>
      <Link href={`/club/${club.id}`} className="ctop">
        <Crest club={club} size={52} />
        <div className="cid">
          <h3 className="cname">{club.name}</h3>
          <p className="ctick">${club.ticker} · POT {club.pot}</p>
        </div>
      </Link>

      <div className="cbadges">
        {out && <span className="tag tag-d">Out</span>}
        {tradeable && !out && <span className="tag tag-ok">Live</span>}
        {showsVerifiedBadge(club) && <span className="tag tag-b">Verified</span>}
      </div>

      <dl className="cbody">
        {hasMarket ? (
          <>
            <div>
              <dt>Market cap</dt>
              <dd data-state="live">{usd(market?.marketCap ?? null, { compact: true })}</dd>
            </div>
            <div>
              <dt>24h</dt>
              <dd
                data-state="live"
                style={market?.change24h != null
                  ? { color: market.change24h >= 0 ? "var(--ok)" : "var(--crit)" }
                  : undefined}
              >
                {percent(market?.change24h ?? null)}
              </dd>
            </div>
          </>
        ) : (
          <>
            <div><dt>Home</dt><dd data-state="unavailable">{club.city}</dd></div>
            <div><dt>Status</dt><dd data-state="unavailable">Drawn</dd></div>
          </>
        )}
      </dl>

      {tradeable && club.links.buy ? (
        <a className="cbuy" href={club.links.buy} target="_blank" rel="noopener noreferrer">
          Buy ${club.ticker}
        </a>
      ) : (
        <span className="cbuy">Launching soon</span>
      )}
    </article>
  );
}
