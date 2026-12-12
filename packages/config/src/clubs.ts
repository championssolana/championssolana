import type { Club, CrestPatternName, Pot } from "@champions/core";

/**
 * CHAMPIONS — the 36 clubs, 2026/27 league phase.
 *
 * ★ THIS IS THE FILE YOU EDIT ALL SEASON. ★
 *
 * Nothing in the frontend hardcodes a club. Names, tickers, pots, addresses,
 * links, flags, status and display order all come from here, so a result night
 * is a commit to this file rather than a code change.
 *
 * CRESTS
 * ------
 * Drop a logo file at apps/web/public/crests/<id>.svg (or .png) and the site
 * uses it. Until then each club shows a mark generated from its real colours
 * and kit pattern, so the grid is never broken images. `crest.mode` controls
 * which is preferred; the UI falls back on its own when a file is missing.
 *
 * Club names are used nominatively — to say which club a community backs.
 */

interface ClubSeed {
  id: string; name: string; city: string; country: string;
  ticker: string; pot: Pot; order: number;
  colors: { primary: string; secondary: string };
  ink: string;
  pattern: CrestPatternName;
}

/** Expands a seed into a full Club. Every field is set here or explicitly null
 *  — there is no implicit default hiding anywhere. */
function club(seed: ClubSeed): Club {
  return {
    id: seed.id,
    name: seed.name,
    city: seed.city,
    country: seed.country,
    ticker: seed.ticker,
    pot: seed.pot,
    colors: seed.colors,
    ink: seed.ink,
    crest: { mode: "monogram", file: `${seed.id}.svg`, pattern: seed.pattern },
    token: { address: null, decimals: 6, pairAddress: null, launchedAt: null },
    links: { buy: null, dex: null, explorer: null, x: null },
    flags: { tokenLive: false, dexPaid: false, featured: false },
    season: { status: "ACTIVE", order: seed.order, note: null },
  };
}

export const CLUBS: readonly Club[] = [
  club({
    id: "psg", name: "PARIS", city: "Paris", country: "FR",
    ticker: "PSG", pot: 1, order: 1,
    colors: { primary: "#004170", secondary: "#DA291C" }, ink: "#FFFFFF", pattern: "sash",
  }),
  club({
    id: "bayern", name: "BAYERN MÜNCHEN", city: "Munich", country: "DE",
    ticker: "BAY", pot: 1, order: 2,
    colors: { primary: "#DC052D", secondary: "#FFFFFF" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "real-madrid", name: "REAL MADRID", city: "Madrid", country: "ES",
    ticker: "RMA", pot: 1, order: 3,
    colors: { primary: "#E9E9EA", secondary: "#FEBE10" }, ink: "#0A1120", pattern: "solid",
  }),
  club({
    id: "liverpool", name: "LIVERPOOL", city: "Liverpool", country: "GB",
    ticker: "LIV", pot: 1, order: 4,
    colors: { primary: "#C8102E", secondary: "#00B2A9" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "inter", name: "INTER", city: "Milan", country: "IT",
    ticker: "INT", pot: 1, order: 5,
    colors: { primary: "#0A52A1", secondary: "#0B0B0B" }, ink: "#FFFFFF", pattern: "stripes",
  }),
  club({
    id: "man-city", name: "MAN CITY", city: "Manchester", country: "GB",
    ticker: "MCI", pot: 1, order: 6,
    colors: { primary: "#6CABDD", secondary: "#1C2C5B" }, ink: "#0A1120", pattern: "solid",
  }),
  club({
    id: "arsenal", name: "ARSENAL", city: "London", country: "GB",
    ticker: "ARS", pot: 1, order: 7,
    colors: { primary: "#EF0107", secondary: "#023474" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "barcelona", name: "BARCELONA", city: "Barcelona", country: "ES",
    ticker: "BAR", pot: 1, order: 8,
    colors: { primary: "#A50044", secondary: "#004D98" }, ink: "#FFFFFF", pattern: "stripes",
  }),
  club({
    id: "atletico", name: "ATLETI", city: "Madrid", country: "ES",
    ticker: "ATM", pot: 1, order: 9,
    colors: { primary: "#CB3524", secondary: "#262E62" }, ink: "#FFFFFF", pattern: "stripes",
  }),
  club({
    id: "dortmund", name: "B. DORTMUND", city: "Dortmund", country: "DE",
    ticker: "BVB", pot: 2, order: 1,
    colors: { primary: "#FDE100", secondary: "#101010" }, ink: "#101010", pattern: "solid",
  }),
  club({
    id: "roma", name: "ROMA", city: "Rome", country: "IT",
    ticker: "ROM", pot: 2, order: 2,
    colors: { primary: "#8E1F2F", secondary: "#F0BC42" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "sporting", name: "SPORTING CP", city: "Lisbon", country: "PT",
    ticker: "SCP", pot: 2, order: 3,
    colors: { primary: "#008057", secondary: "#FFFFFF" }, ink: "#FFFFFF", pattern: "hoops",
  }),
  club({
    id: "aston-villa", name: "ASTON VILLA", city: "Birmingham", country: "GB",
    ticker: "AVL", pot: 2, order: 4,
    colors: { primary: "#670E36", secondary: "#95BFE5" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "porto", name: "PORTO", city: "Porto", country: "PT",
    ticker: "POR", pot: 2, order: 5,
    colors: { primary: "#003DA5", secondary: "#FFFFFF" }, ink: "#FFFFFF", pattern: "stripes",
  }),
  club({
    id: "man-utd", name: "MAN UTD", city: "Manchester", country: "GB",
    ticker: "MUN", pot: 2, order: 6,
    colors: { primary: "#DA291C", secondary: "#FBE122" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "club-brugge", name: "CLUB BRUGGE", city: "Bruges", country: "BE",
    ticker: "BRU", pot: 2, order: 7,
    colors: { primary: "#0033A0", secondary: "#101010" }, ink: "#FFFFFF", pattern: "stripes",
  }),
  club({
    id: "betis", name: "REAL BETIS", city: "Seville", country: "ES",
    ticker: "BET", pot: 2, order: 8,
    colors: { primary: "#00954C", secondary: "#FFFFFF" }, ink: "#FFFFFF", pattern: "stripes",
  }),
  club({
    id: "psv", name: "PSV", city: "Eindhoven", country: "NL",
    ticker: "PSV", pot: 2, order: 9,
    colors: { primary: "#ED1B24", secondary: "#FFFFFF" }, ink: "#FFFFFF", pattern: "stripes",
  }),
  club({
    id: "feyenoord", name: "FEYENOORD", city: "Rotterdam", country: "NL",
    ticker: "FEY", pot: 3, order: 1,
    colors: { primary: "#CC0000", secondary: "#FFFFFF" }, ink: "#FFFFFF", pattern: "halves",
  }),
  club({
    id: "lille", name: "LILLE", city: "Lille", country: "FR",
    ticker: "LIL", pot: 3, order: 2,
    colors: { primary: "#E01E13", secondary: "#002E5F" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "bodo-glimt", name: "BODØ/GLIMT", city: "Bodø", country: "NO",
    ticker: "BOD", pot: 3, order: 3,
    colors: { primary: "#FFDD00", secondary: "#101010" }, ink: "#101010", pattern: "solid",
  }),
  club({
    id: "napoli", name: "NAPOLI", city: "Naples", country: "IT",
    ticker: "NAP", pot: 3, order: 4,
    colors: { primary: "#12A0D7", secondary: "#FFFFFF" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "leipzig", name: "LEIPZIG", city: "Leipzig", country: "DE",
    ticker: "RBL", pot: 3, order: 5,
    colors: { primary: "#DD0741", secondary: "#001F47" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "villarreal", name: "VILLARREAL", city: "Villarreal", country: "ES",
    ticker: "VIL", pot: 3, order: 6,
    colors: { primary: "#FFE667", secondary: "#005187" }, ink: "#101010", pattern: "solid",
  }),
  club({
    id: "fenerbahce", name: "FENERBAHÇE", city: "Istanbul", country: "TR",
    ticker: "FEN", pot: 3, order: 7,
    colors: { primary: "#FFED00", secondary: "#00296B" }, ink: "#101010", pattern: "stripes",
  }),
  club({
    id: "shakhtar", name: "SHAKHTAR", city: "Donetsk", country: "UA",
    ticker: "SHK", pot: 3, order: 8,
    colors: { primary: "#F47B20", secondary: "#101010" }, ink: "#101010", pattern: "stripes",
  }),
  club({
    id: "galatasaray", name: "GALATASARAY", city: "Istanbul", country: "TR",
    ticker: "GAL", pot: 3, order: 9,
    colors: { primary: "#A90432", secondary: "#FDB913" }, ink: "#FFFFFF", pattern: "halves",
  }),
  club({
    id: "slavia", name: "SLAVIA PRAHA", city: "Prague", country: "CZ",
    ticker: "SLA", pot: 4, order: 1,
    colors: { primary: "#D7141A", secondary: "#FFFFFF" }, ink: "#FFFFFF", pattern: "halves",
  }),
  club({
    id: "slovan", name: "S. BRATISLAVA", city: "Bratislava", country: "SK",
    ticker: "SLO", pot: 4, order: 2,
    colors: { primary: "#005BAA", secondary: "#FFFFFF" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "stuttgart", name: "STUTTGART", city: "Stuttgart", country: "DE",
    ticker: "VFB", pot: 4, order: 3,
    colors: { primary: "#E32219", secondary: "#FFFFFF" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "aek", name: "AEK ATHENS", city: "Athens", country: "GR",
    ticker: "AEK", pot: 4, order: 4,
    colors: { primary: "#FFD400", secondary: "#101010" }, ink: "#101010", pattern: "solid",
  }),
  club({
    id: "lask", name: "LASK", city: "Linz", country: "AT",
    ticker: "LSK", pot: 4, order: 5,
    colors: { primary: "#17181B", secondary: "#F0F0F0" }, ink: "#FFFFFF", pattern: "stripes",
  }),
  club({
    id: "como", name: "COMO", city: "Como", country: "IT",
    ticker: "COM", pot: 4, order: 6,
    colors: { primary: "#005BBB", secondary: "#FFFFFF" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "lens", name: "LENS", city: "Lens", country: "FR",
    ticker: "LEN", pot: 4, order: 7,
    colors: { primary: "#FFF200", secondary: "#E2001A" }, ink: "#101010", pattern: "stripes",
  }),
  club({
    id: "viking", name: "VIKING", city: "Stavanger", country: "NO",
    ticker: "VIK", pot: 4, order: 8,
    colors: { primary: "#003DA5", secondary: "#FFFFFF" }, ink: "#FFFFFF", pattern: "solid",
  }),
  club({
    id: "sabah", name: "SABAH", city: "Masazir", country: "AZ",
    ticker: "SAB", pot: 4, order: 9,
    colors: { primary: "#141418", secondary: "#E5449A" }, ink: "#FFFFFF", pattern: "solid",
  }),
];

export const CLUB_COUNT = 36;
export const CLUBS_PER_POT = 9;
