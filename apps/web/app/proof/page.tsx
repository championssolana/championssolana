import type { Metadata } from "next";
import { CounterRow } from "@/components/Counters";
import { getBurnHistory, getPublicStats } from "@/lib/stats";
import { usd, compactNumber, isoToUtc } from "@/lib/format";
import { explorerTx } from "@/lib/env";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Proof",
  description: "Every buyback and burn, with its transaction signatures.",
};

export default async function ProofPage() {
  const [{ cycles, state }, stats] = await Promise.all([getBurnHistory(), getPublicStats()]);

  return (
    <main>
      <header className="hero hero-sm">
        <div className="wrap">
          <p className="kicker"><span className="live" />100% verifiable onchain</p>
          <h1 className="pagetitle">PROOF</h1>
          <div className="rule" />
          <p className="lede">
            Every completed cycle, with what was allocated and what actually happened after slippage
            and network fees. Those two are not the same number, and both are shown.
          </p>
        </div>
      </header>

      <section className="wrap" style={{ paddingBottom: 40 }}>
        <CounterRow stats={stats} />
      </section>

      <section className="wrap" style={{ paddingBottom: 72, display: "grid", gap: 22 }}>
        {cycles.length === 0 ? (
          <div className="empty">
            <h3 className="h3">No burns yet</h3>
            <p>
              {state === "placeholder"
                ? "The buyback worker has not run its first cycle. When it does, every cycle appears here with its swap, burn and treasury signatures — nothing is published without them."
                : "Burn history is temporarily unavailable. This page shows nothing rather than a number it cannot verify right now."}
            </p>
          </div>
        ) : (
          <div className="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Cycle</th>
                  <th className="num">Fees processed</th>
                  <th className="num">Allocated</th>
                  <th className="num">$CHAMP bought</th>
                  <th className="num">$CHAMP burned</th>
                  <th>Proof</th>
                  <th>Completed</th>
                </tr>
              </thead>
              <tbody>
                {cycles.map((c) => (
                  <tr key={c.seq}>
                    <td style={{ fontFamily: "var(--mono)" }}>#{c.seq}</td>
                    <td className="num">{usd(c.feesUsd)}</td>
                    <td className="num">{usd(c.buybackUsd)}</td>
                    <td className="num">{compactNumber(Number(c.champPurchased))}</td>
                    <td className="num" style={{ color: "var(--champ)" }}>{compactNumber(Number(c.champBurned))}</td>
                    <td>
                      <span style={{ display: "flex", gap: 10 }}>
                        {c.swapSig && <a href={explorerTx(c.swapSig)} target="_blank" rel="noopener noreferrer">Swap</a>}
                        {c.burnSig && <a href={explorerTx(c.burnSig)} target="_blank" rel="noopener noreferrer">Burn</a>}
                        {c.treasurySig && <a href={explorerTx(c.treasurySig)} target="_blank" rel="noopener noreferrer">Treasury</a>}
                      </span>
                    </td>
                    <td style={{ fontFamily: "var(--mono)", color: "var(--dim)", fontSize: "0.78rem" }}>
                      {isoToUtc(c.completedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="panel">
          <p className="label" style={{ marginBottom: 10 }}>How to read this page</p>
          <p>
            &ldquo;Allocated&rdquo; is what the split assigned. &ldquo;$CHAMP bought&rdquo; is what the
            swap actually returned after slippage, and &ldquo;burned&rdquo; is what was actually
            destroyed. A gap between them is normal and is shown rather than hidden. Any cycle without
            all three signatures is not counted as complete anywhere on this site.
          </p>
        </div>
      </section>
    </main>
  );
}
