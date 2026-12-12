import Link from "next/link";
import type { Metadata } from "next";
import { SEASON, allClubs, clubsByPot } from "@champions/config";
import { Crest } from "@/components/Crest";
import { PotSection } from "@/components/PotSection";
import { getMarketData } from "@/lib/market";
import { usd, percent } from "@/lib/format";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Clubs",
  description: "All 36 clubs, ranked onchain by 24h volume.",
};

export default async function ClubsPage() {
  const { data: market, state } = await getMarketData();

  const ranked = allClubs()
    .map((club) => ({ club, m: market[club.id] }))
    .sort((a, b) => {
      const av = a.m?.volume24h ?? null;
      const bv = b.m?.volume24h ?? null;
      if (av === null && bv === null) return a.club.name.localeCompare(b.club.name);
      if (av === null) return 1;
      if (bv === null) return -1;
      return bv - av;
    });

  return (
    <main>
      <header className="hero hero-sm">
        <div className="wrap">
          <p className="kicker"><span className="live" />All 36 clubs</p>
          <h1 className="pagetitle">THE ONCHAIN TABLE</h1>
          <div className="rule" />
          <p className="lede">
            Madrid may lead on the pitch. This is the other table — ranked by what communities actually trade.
          </p>
        </div>
      </header>

      <section className="wrap" style={{ paddingBottom: "clamp(40px,6vw,64px)" }}>
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                <th className="rank">#</th>
                <th>Club</th>
                <th className="num">24h volume</th>
                <th className="num">Market cap</th>
                <th className="num">24h</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map(({ club, m }, i) => (
                <tr key={club.id}>
                  <td className="rank" data-top={i < 3}>{String(i + 1).padStart(2, "0")}</td>
                  <td>
                    <Link href={`/club/${club.id}`} className="cellclub">
                      <Crest club={club} size={30} />
                      <span>
                        <b>{club.name}</b>
                        <em>${club.ticker} · {club.city}</em>
                      </span>
                    </Link>
                  </td>
                  <td className="num">{usd(m?.volume24h ?? null, { compact: true })}</td>
                  <td className="num">{usd(m?.marketCap ?? null, { compact: true })}</td>
                  <td className="num" style={m?.change24h != null ? { color: m.change24h >= 0 ? "var(--ok)" : "var(--crit)" } : undefined}>
                    {m?.change24h != null ? percent(m.change24h) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="noterow">
          {state === "live"
            ? <><span className="tag tag-ok">Live</span> Market data refreshes every 60 seconds.</>
            : <><span className="tag tag-g">Pre-launch</span> Ranking activates once tokens are deployed and their addresses are set.</>}
        </p>
      </section>

      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="shead">
          <div>
            <h2 className="h2">By pot</h2>
            <p>The {SEASON.label} draw put nine clubs in each pot. Their tokens all launch together.</p>
          </div>
          <span className="snum">POTS 1–4</span>
        </div>
        {clubsByPot().map(({ pot, clubs }) => (
          <PotSection key={pot} pot={pot} clubs={clubs} market={market} />
        ))}
      </section>
    </main>
  );
}
