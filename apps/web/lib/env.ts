/** Public runtime config. Nothing secret is read here — this module is
 *  imported by client components. */
export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://championsol.fun",
  champMint: process.env.NEXT_PUBLIC_CHAMP_MINT ?? null,
  treasury: process.env.NEXT_PUBLIC_TREASURY_ADDRESS ?? null,
  explorerBase: process.env.NEXT_PUBLIC_EXPLORER_BASE ?? "https://solscan.io",
  champBuyUrl: process.env.NEXT_PUBLIC_CHAMP_BUY_URL ?? null,
} as const;

const base = () => SITE.explorerBase.replace(/\/$/, "");
export const explorerAccount = (a: string) => `${base()}/account/${a}`;
export const explorerToken = (a: string) => `${base()}/token/${a}`;
export const explorerTx = (s: string) => `${base()}/tx/${s}`;
