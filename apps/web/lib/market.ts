import { allClubs } from "@champions/config";

/**
 * CHAMPIONS — market data.
 *
 * One upstream path, one cache, one shape. The homepage renders 36 club cards
 * from a SINGLE server-side fetch — never 36 requests from the browser, and
 * never one RPC call per card.
 *
 * DexScreener's token endpoint takes up to 30 comma-separated addresses, so 36
 * clubs is two requests, cached for MARKET_CACHE_SECONDS.
 */

export interface MarketSnapshot {
  clubId: string;
  priceUsd: number | null;
  marketCap: number | null;
  volume24h: number | null;
  change24h: number | null;
  liquidity: number | null;
  pairUrl: string | null;
}

export interface MarketResult {
  data: Record<string, MarketSnapshot>;
  /** "live" once an address resolved, "unavailable" if upstream failed,
   *  "placeholder" before any token has an address. */
  state: "live" | "unavailable" | "placeholder";
  fetchedAt: string;
}

const CACHE_SECONDS = Number(process.env.MARKET_CACHE_SECONDS ?? 60);
const API_BASE = process.env.MARKET_API_BASE ?? "https://api.dexscreener.com";
const CHUNK = 30;

let cache: { at: number; result: MarketResult } | null = null;

interface DexPair {
  baseToken?: { address?: string };
  priceUsd?: string;
  marketCap?: number;
  fdv?: number;
  volume?: { h24?: number };
  priceChange?: { h24?: number };
  liquidity?: { usd?: number };
  url?: string;
}

const blank = (clubId: string): MarketSnapshot => ({
  clubId, priceUsd: null, marketCap: null, volume24h: null,
  change24h: null, liquidity: null, pairUrl: null,
});

function readPairs(payload: unknown): DexPair[] {
  if (Array.isArray(payload)) return payload as DexPair[];
  if (payload && typeof payload === "object" && "pairs" in payload) {
    const p = (payload as { pairs?: unknown }).pairs;
    if (Array.isArray(p)) return p as DexPair[];
  }
  return [];
}

/**
 * Fold a batch of pairs into the snapshot map.
 *
 * Exported because it holds the only real logic here — "when a token has
 * several pools, keep the deepest one" is easy to get backwards and impossible
 * to spot by eye.
 */
export function mergePairs(
  pairs: DexPair[],
  byAddress: Map<string, string>,
  into: Record<string, MarketSnapshot>
): Record<string, MarketSnapshot> {
  for (const pair of pairs) {
    const address = pair.baseToken?.address?.toLowerCase();
    if (!address) continue;
    const clubId = byAddress.get(address);
    if (!clubId) continue;

    const liquidity = pair.liquidity?.usd ?? null;
    const existing = into[clubId];
    if (existing && existing.liquidity !== null && liquidity !== null && liquidity < existing.liquidity) continue;

    const price = pair.priceUsd ? Number(pair.priceUsd) : null;
    into[clubId] = {
      clubId,
      priceUsd: price !== null && Number.isFinite(price) ? price : null,
      marketCap: pair.marketCap ?? pair.fdv ?? null,
      volume24h: pair.volume?.h24 ?? null,
      change24h: pair.priceChange?.h24 ?? null,
      liquidity,
      pairUrl: pair.url ?? null,
    };
  }
  return into;
}

/**
 * Failure is a first-class outcome: if upstream is down the result comes back
 * `unavailable` and the UI says so, rather than showing a stale or invented
 * number. Nothing here throws into a page render.
 */
export async function getMarketData(): Promise<MarketResult> {
  const now = Date.now();
  if (cache && now - cache.at < CACHE_SECONDS * 1000) return cache.result;

  const clubs = allClubs();
  const data: Record<string, MarketSnapshot> = {};
  for (const c of clubs) data[c.id] = blank(c.id);

  const withAddress = clubs.filter((c) => c.token.address);
  if (withAddress.length === 0) {
    const result: MarketResult = { data, state: "placeholder", fetchedAt: new Date().toISOString() };
    cache = { at: now, result };
    return result;
  }

  const byAddress = new Map(withAddress.map((c) => [c.token.address!.toLowerCase(), c.id]));
  let failed = false;

  for (let i = 0; i < withAddress.length; i += CHUNK) {
    const group = withAddress.slice(i, i + CHUNK);
    const addresses = group.map((c) => c.token.address!).join(",");
    try {
      const res = await fetch(`${API_BASE}/tokens/v1/solana/${addresses}`, {
        headers: { accept: "application/json" },
        next: { revalidate: CACHE_SECONDS },
      });
      if (!res.ok) { failed = true; continue; }
      mergePairs(readPairs(await res.json()), byAddress, data);
    } catch {
      failed = true;
    }
  }

  const resolved = Object.values(data).some((s) => s.priceUsd !== null);
  const result: MarketResult = {
    data,
    state: resolved ? "live" : failed ? "unavailable" : "placeholder",
    fetchedAt: new Date().toISOString(),
  };
  cache = { at: now, result };
  return result;
}

export async function getClubMarket(clubId: string): Promise<MarketSnapshot | null> {
  const { data } = await getMarketData();
  return data[clubId] ?? null;
}
