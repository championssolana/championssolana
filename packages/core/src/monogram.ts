import type { CrestPatternName } from "./types";

/**
 * CHAMPIONS — generated club marks.
 *
 * These are the FALLBACK. When a real logo file exists at /crests/<id>.svg the
 * UI shows that instead; this is what renders for any club whose file is
 * missing, so the grid is never a row of broken images.
 *
 * The pattern vocabulary comes from football kits — stripes, hoops, halves, a
 * sash — rather than from badges, and the mark is a rounded badge rather than
 * a shield, because a shield silhouette reads as an official club crest.
 *
 * Output is a plain SVG string with no dependencies, so it renders on the
 * server and inlines into the page: 36 marks cost zero network requests.
 */

export const CREST_PATTERNS: readonly CrestPatternName[] = [
  "stripes", "hoops", "halves", "sash", "chevron", "solid",
];

export interface MonogramInput {
  ticker: string;
  primary: string;
  secondary: string;
  /** Text colour; pass the club's `ink` so it stays legible on `primary`. */
  ink?: string;
  pattern?: CrestPatternName;
  size?: number;
  titled?: boolean;
}

function hashTicker(ticker: string): number {
  let h = 2166136261;
  for (let i = 0; i < ticker.length; i++) {
    h ^= ticker.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function patternForTicker(ticker: string): CrestPatternName {
  return CREST_PATTERNS[hashTicker(ticker.toUpperCase()) % CREST_PATTERNS.length] ?? "solid";
}

function isLight(hex: string): boolean {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return false;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.55;
}

function escapeXml(v: string): string {
  return v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function patternBody(pattern: CrestPatternName, secondary: string): string {
  switch (pattern) {
    case "stripes":
      return [16, 32, 48].map((x) => `<rect x="${x - 5}" y="0" width="9" height="64" fill="${secondary}" opacity=".92"/>`).join("");
    case "hoops":
      return [14, 32, 50].map((y) => `<rect x="0" y="${y - 5}" width="64" height="9" fill="${secondary}" opacity=".92"/>`).join("");
    case "halves":
      return `<rect x="32" y="0" width="32" height="64" fill="${secondary}"/>`;
    case "sash":
      return `<path d="M0 64 L64 0 L64 22 L22 64 Z" fill="${secondary}" opacity=".95"/>`;
    case "chevron":
      return `<path d="M0 44 L32 14 L64 44 L64 64 L32 34 L0 64 Z" fill="${secondary}" opacity=".95"/>`;
    default:
      return "";
  }
}

export function monogramSvg(input: MonogramInput): string {
  const { primary, secondary, size = 64, titled = true } = input;
  const ticker = input.ticker.toUpperCase().slice(0, 3);
  const pattern = input.pattern ?? patternForTicker(ticker);
  const ink = input.ink ?? (isLight(primary) ? "#0A1120" : "#F2F6FD");
  const uid = `c${hashTicker(ticker).toString(36)}`;

  // Over a patterned ground the letters would fight the stripes, so they get a
  // soft plate in the club's primary colour behind them.
  const needsPlate = pattern !== "solid" && pattern !== "halves";
  const plate = needsPlate
    ? `<rect x="5" y="23" width="54" height="18" rx="3" fill="${primary}" opacity="0.88"/>`
    : "";

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}"`,
    ` role="img"${titled ? ` aria-label="${escapeXml(ticker)}"` : ' aria-hidden="true"'}>`,
    `<defs>`,
    `<clipPath id="${uid}"><rect width="64" height="64" rx="14"/></clipPath>`,
    `<linearGradient id="g${uid}" x1="0" y1="0" x2="0" y2="1">`,
    `<stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".48" stop-color="#fff" stop-opacity="0"/>`,
    `</linearGradient>`,
    `</defs>`,
    `<g clip-path="url(#${uid})">`,
    `<rect width="64" height="64" fill="${primary}"/>`,
    patternBody(pattern, secondary),
    plate,
    `<text x="32" y="32.5" fill="${ink}" font-family="Archivo, Helvetica Neue, Arial, sans-serif"`,
    ` font-size="${ticker.length >= 3 ? 17 : 21}" font-weight="900" letter-spacing="0.4"`,
    ` text-anchor="middle" dominant-baseline="central">${escapeXml(ticker)}</text>`,
    `<rect width="64" height="64" fill="url(#g${uid})"/>`,
    `</g>`,
    `<rect x="0.75" y="0.75" width="62.5" height="62.5" rx="13.25" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>`,
    `</svg>`,
  ].join("");
}
