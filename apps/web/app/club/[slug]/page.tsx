import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allClubs, getClub, isEliminated, isTradeable, showsVerifiedBadge } from "@champions/config";
import { Crest } from "@/components/Crest";
import { CopyAddress } from "@/components/CopyAddress";
import { getClubMarket } from "@/lib/market";
import { usd, percent } from "@/lib/format";
import { explorerToken } from "@/lib/env";

export const revalidate = 60;

export function generateStaticParams() {
  return allClubs().map((club) => ({ slug: club.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const club = getClub(slug);
  if (!club) return { title: "Club not found" };
  return {
    title: `${club.name} — $${club.ticker}`,
    description: `Back ${club.name} onchain. $${club.ticker} is one of 36 club tokens feeding $CHAMP.`,
  };
}

export default async function ClubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const club = getClub(slug);
  if (!club) notFound();

  const market = await getClubMarket(club.id);
  const tradeable = isTradeable(club);
  const out = isEliminated(club);

  return (
    <main>
      <header className="hero hero-sm">
        <div className="wrap clubhero">
          <Crest club={club} size={104} />
          <div>
            <h1 className="clubtitle">{club.name}</h1>
            <p className="clubsub">${club.ticker} · Pot {club.pot} · {club.city}</p>
            <div className="cbadges" style={{ justifyContent: "flex-start", marginTop: 14 }}>
              {out
                ? <span className="tag tag-d">Eliminated</span>
                : <span className="tag tag-b">{club.season.status.replace(/_/g, " ")}</span>}
              {tradeable && <span className="tag tag-ok">Token live</span>}
              {showsVerifiedBadge(club) && <span className="tag tag-b">Verified profile</span>}
            </div>
          </div>
        </div>
      </header>

      <section className="wrap" style={{ paddingBottom: 32 }}>
        <dl className="statgrid">
          <div className="stat">
            <dt>Market cap</dt>
            <dd data-state={market?.marketCap != null ? "live" : "unavailable"}>{usd(market?.marketCap ?? null, { compact: true })}</dd>
          </div>
          <div className="stat">
            <dt>24h volume</dt>
            <dd data-state={market?.volume24h != null ? "live" : "unavailable"}>{usd(market?.volume24h ?? null, { compact: true })}</dd>
          </div>
          <div className="stat">
            <dt>Price</dt>
            <dd data-state={market?.priceUsd != null ? "live" : "unavailable"}>{usd(market?.priceUsd ?? null)}</dd>
          </div>
          <div className="stat">
            <dt>24h change</dt>
            <dd data-state={market?.change24h != null ? "live" : "unavailable"}>
              {market?.change24h != null ? percent(market.change24h) : "—"}
            </dd>
          </div>
        </dl>
      </section>

      <section className="wrap" style={{ display: "grid", gap: 14, paddingBottom: 44 }}>
        <CopyAddress address={club.token.address} label={`$${club.ticker} contract address`} />
        <div className="ctas" style={{ marginTop: 0 }}>
          {tradeable && club.links.buy
            ? <a className="btn btn-p" href={club.links.buy} target="_blank" rel="noopener noreferrer">Buy ${club.ticker}</a>
            : <span className="btn" aria-disabled="true">Launching soon</span>}
          {club.token.address && (
            <a className="btn btn-g" href={club.links.explorer ?? explorerToken(club.token.address)} target="_blank" rel="noopener noreferrer">
              View on explorer
            </a>
          )}
        </div>
      </section>

      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="shead">
          <div>
            <h2 className="h2">CHAMPIONS contribution</h2>
            <p>What this club&apos;s trading has fed into the $CHAMP buyback and burn.</p>
          </div>
        </div>
        <div className="empty">
          <h3 className="h3">Per-club attribution not available</h3>
          <p>
            Creator fees for all 36 tokens accumulate in a single vault and are claimed together, so a
            claim cannot be split by club with certainty. Rather than publish an estimate beside real
            transaction signatures, this panel stays empty until attribution can be proven onchain.
          </p>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 64 }}>
        <Link className="btn btn-g" href="/clubs">← All clubs</Link>
      </section>
    </main>
  );
}
