import type { Metadata } from "next";
import { CopyAddress } from "@/components/CopyAddress";
import { SITE, explorerAccount } from "@/lib/env";
import { getPublicStats } from "@/lib/stats";
import { SEASON } from "@champions/config";
import { usd } from "@/lib/format";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Treasury",
  description: "Where the other 50% goes, and what it is spent on.",
};

const USES = [
  { t: "Marketing & advertising", b: "Paid reach, creator collaborations, and campaigns around matchdays." },
  { t: "Community growth", b: "Rewards for club communities that build, not for holding." },
  { t: "DEX & listing costs", b: "Enhanced profiles and listings, prioritised by real trading activity." },
  { t: "Infrastructure", b: "RPC, hosting, database, and the worker that runs the burn cycle." },
];

export default async function TreasuryPage() {
  const stats = await getPublicStats();
  return (
    <main>
      <header className="hero hero-sm">
        <div className="wrap">
          <p className="kicker"><span className="live" />The other half</p>
          <h1 className="pagetitle">TREASURY</h1>
          <div className="rule" />
          <p className="lede">
            Half of every claim funds the work that keeps the project running. The wallet is public,
            so what goes in and what goes out can be checked by anyone.
          </p>
        </div>
      </header>

      <section className="wrap" style={{ display: "grid", gap: 14, paddingBottom: 42 }}>
        <CopyAddress address={SITE.treasury} label="Treasury wallet" />
        {SITE.treasury && (
          <div className="ctas" style={{ marginTop: 0 }}>
            <a className="btn btn-g" href={explorerAccount(SITE.treasury)} target="_blank" rel="noopener noreferrer">
              View on explorer
            </a>
          </div>
        )}
        <dl className="statgrid" style={{ marginTop: 8 }}>
          <div className="stat">
            <dt>Treasury generated</dt>
            <dd data-state={stats.state === "live" ? "live" : "unavailable"}>
              {stats.state === "live" ? usd(stats.treasuryGeneratedUsd, { compact: true }) : "—"}
            </dd>
          </div>
          <div className="stat"><dt>Share of fees</dt><dd>50%</dd></div>
          <div className="stat"><dt>Cycle</dt><dd>{SEASON.burnIntervalHours}h</dd></div>
          <div className="stat"><dt>Custody</dt><dd>Cold</dd></div>
        </dl>
      </section>

      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="shead">
          <div>
            <h2 className="h2">What it is spent on</h2>
            <p>Operational spending decided by the project. It is not a fund held on behalf of holders.</p>
          </div>
        </div>
        <div className="flow">
          {USES.map((u) => (
            <div className="step" key={u.t}>
              <h3 className="h3">{u.t}</h3>
              <p>{u.b}</p>
            </div>
          ))}
        </div>
        <div className="panel panel-gold" style={{ marginTop: 22 }}>
          <p className="label" style={{ marginBottom: 10, color: "var(--champ)" }}>Be clear about this</p>
          <p>
            Treasury spending is discretionary operational expenditure. It is not a dividend, not a
            reserve backing any token, and not a promise of value to holders. Money spent on marketing
            is money spent — it does not return to the treasury or to holders.
          </p>
        </div>
      </section>
    </main>
  );
}
