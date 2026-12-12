import { NextResponse } from "next/server";
import { allClubs } from "@champions/config";
import { getMarketData } from "@/lib/market";

export const revalidate = 60;

/** Everything the club grid needs, in one response. Never 36 requests. */
export async function GET() {
  const { data, state, fetchedAt } = await getMarketData();
  return NextResponse.json(
    {
      state,
      fetchedAt,
      clubs: allClubs().map((c) => ({
        id: c.id, name: c.name, ticker: c.ticker, pot: c.pot,
        status: c.season.status, tokenAddress: c.token.address,
        tokenLive: c.flags.tokenLive, dexPaid: c.flags.dexPaid,
        market: data[c.id] ?? null,
      })),
    },
    { headers: { "cache-control": "public, s-maxage=60, stale-while-revalidate=120" } }
  );
}
