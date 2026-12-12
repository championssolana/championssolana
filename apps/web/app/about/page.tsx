import type { Metadata } from "next";
import { BRANDING, SEASON, allClubs } from "@champions/config";

export const metadata: Metadata = {
  title: "About",
  description: "What CHAMPIONS is, how the 50/50 works, and what it is not.",
};

export default function AboutPage() {
  const total = allClubs().length;
  return (
    <main>
      <header className="hero hero-sm">
        <div className="wrap">
          <p className="kicker"><span className="live" />Independent community project</p>
          <h1 className="pagetitle">ABOUT</h1>
          <div className="rule" />
          <p className="lede">{BRANDING.shortPitch}</p>
        </div>
      </header>

      <section className="sec wrap" style={{ paddingTop: 10 }}>
        <div style={{ display: "grid", gap: 34, maxWidth: "72ch" }}>
          <div>
            <h2 className="h2">The idea</h2>
            <p style={{ color: "var(--mist)", marginTop: 12 }}>
              {total} clubs, one champion. Each club has a community token; supporters back the club
              they believe in. The competition provides the story for the whole season, and the tokens
              provide a way to take part in it onchain.
            </p>
          </div>
          <div>
            <h2 className="h2">The mechanism</h2>
            <p style={{ color: "var(--mist)", marginTop: 12 }}>
              Creator fees from all {total} club tokens are claimed every {SEASON.burnIntervalHours} hours.
              What actually arrives is split in whole lamports: half is swapped for $CHAMP and burned,
              half goes to the treasury. Every step produces a transaction signature, and the site
              publishes all of them. Nothing appears as complete without its proof.
            </p>
          </div>
          <div>
            <h2 className="h2">What this is not</h2>
            <p style={{ color: "var(--mist)", marginTop: 12 }}>
              It is not an investment, and no part of it promises a return. It is not affiliated with
              any competition or club. Club names appear only to say which club a community is backing.
            </p>
          </div>
          <div className="panel panel-crit">
            <p className="label" style={{ marginBottom: 10, color: "var(--crit)" }}>Risk</p>
            <p>{BRANDING.riskStatement}</p>
          </div>
          <div className="panel">
            <p className="label" style={{ marginBottom: 10 }}>Independence</p>
            <p>{BRANDING.disclaimer}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
