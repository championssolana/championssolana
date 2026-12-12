import Link from "next/link";
import { BRANDING, SEASON, allClubs, clubsByPot, seasonHeadline } from "@champions/config";
import { CounterRow } from "@/components/Counters";
import { NextBurnCountdown } from "@/components/NextBurnCountdown";
import { PotSection } from "@/components/PotSection";
import { SeasonMatrix } from "@/components/SeasonMatrix";
import { getMarketData } from "@/lib/market";
import { getPublicStats } from "@/lib/stats";

// One server render per minute, shared by every visitor. The browser makes no
// market or RPC calls at all.
export const revalidate = 60;

export default async function HomePage() {
  const [{ data: market }, stats] = await Promise.all([getMarketData(), getPublicStats()]);
  const total = allClubs().length;

  return (
    <main>
      <header className="hero">
        <div className="wrap">
          <div className="ghost" aria-hidden="true">36</div>
          <p className="kicker"><span className="live" />Season {SEASON.label} · League phase</p>
          <h1 className="mega">
            <span>{BRANDING.tagline[0]}</span>
            <span>{BRANDING.tagline[1]}</span>
            <span className="fade">{BRANDING.tagline[2]}</span>
          </h1>
          <div className="rule" />
          <p className="lede">{BRANDING.shortPitch}</p>
          <div className="ctas">
            <Link className="btn btn-p" href="/clubs">Explore clubs</Link>
            <Link className="btn btn-g" href="/#mech">How the burn works</Link>
          </div>
        </div>
      </header>

      <section className="burnbar" id="champ">
        <div className="wrap bb">
          <div>
            <p className="cdlabel"><span className="f" />Next buyback &amp; burn</p>
            <NextBurnCountdown nextRunAt={stats.nextRunAt} />
            <p className="cdsub">Every {SEASON.burnIntervalHours} hours · claimed, split, burned</p>
          </div>
          <div>
            <CounterRow stats={stats} />
            <p className="noterow">
              {stats.state === "live" ? (
                <><span className="tag tag-ok">Live</span> Every figure links to its transaction on Proof.</>
              ) : (
                <><span className="tag tag-g">Pre-launch</span> Counters go live with the first burn. Every figure will link to its transaction.</>
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="sec wrap" id="mech">
        <div className="shead">
          <div>
            <h2 className="h2">Every club feeds the Champion</h2>
            <p>
              Creator fees from all {total} club tokens are claimed on one {SEASON.burnIntervalHours}-hour
              cycle. Half buys $CHAMP and burns it. Half funds the treasury.
            </p>
          </div>
          <span className="snum">50 / 50</span>
        </div>
        <div className="flow">
          <div className="step">
            <div className="n">01</div><h3 className="h3">Fees claimed</h3>
            <p>One transaction, every {SEASON.burnIntervalHours} hours, covering all {total} tokens.</p>
          </div>
          <div className="step step-b">
            <div className="n">02</div><h3 className="h3">Split 50 / 50</h3>
            <p>Whole lamports, on what actually arrived. Never an estimate.</p>
          </div>
          <div className="step step-g">
            <div className="n">03</div><h3 className="h3">Bought &amp; burned</h3>
            <p>Half becomes $CHAMP and is permanently removed from supply.</p>
          </div>
          <div className="step">
            <div className="n">04</div><h3 className="h3">Treasury funded</h3>
            <p>Half pays for growth and running costs. Not a promise of returns.</p>
          </div>
        </div>
      </section>

      <section className="season">
        <div className="wrap sgrid">
          <div>
            <h2 className="stitle">{seasonHeadline()}</h2>
            <p style={{ color: "var(--mist)", margin: "14px 0 0", maxWidth: "42ch", fontSize: "0.95rem" }}>
              As clubs go out their lights go dark — but their tokens stay live and tradeable.
              Nothing is ever switched off.
            </p>
          </div>
          <SeasonMatrix />
        </div>
      </section>

      <section className="sec wrap" id="clubs">
        <div className="shead">
          <div>
            <h2 className="h2">The {total}</h2>
            <p>Four pots of nine, drawn for the {SEASON.label} league phase. Each club has its own token from day one.</p>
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
