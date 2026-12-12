/**
 * CHAMPIONS — branding and legal posture.
 * The project's whole IP position lives in this file plus the names in clubs.ts.
 */
export const BRANDING = {
  projectName: "CHAMPIONS",
  tokenSymbol: "CHAMP",
  domain: "championsol.fun",
  tagline: ["36 CLUBS.", "ONE CHAMPION.", "ONCHAIN."],

  /**
   * ★ Flip to true once logo files are in apps/web/public/crests/.
   *
   * While false every club shows its generated mark, so the grid is complete
   * from day one. While true the site prefers /crests/<id>.svg and falls back
   * to the generated mark for any club whose file is missing — so logos can go
   * in one at a time without a broken image ever appearing.
   */
  useLogoFiles: false,
  shortPitch:
    "Pick your club. Back your colours. Every club trade feeds the $CHAMP buyback — " +
    "and every burn leaves a transaction you can check.",

  disclaimer:
    "CHAMPIONS is an independent community project and is not affiliated with, " +
    "endorsed by, or sponsored by UEFA or any football club.",

  riskStatement:
    "Club tokens are speculative community assets. They carry no guaranteed value, " +
    "return, or utility, and you should not buy them with money you cannot afford to lose. " +
    "Treasury spending is discretionary operational expenditure and is not a promise of " +
    "value to holders.",

  /** Checked by validate.ts, so a slip fails the build rather than the lawyers. */
  forbiddenTerms: [
    "UEFA", "Champions League", "UCL", "Europa League",
    "official partner", "official sponsor", "endorsed by", "in partnership with",
  ],
} as const;
