/**
 * CHAMPIONS — design tokens.
 *
 * A European match night as a broadcast graphics package: cold arc-lamp light
 * on near-black, with ONE reserved gold that appears only where $CHAMP, burns
 * and the champion appear. If gold starts showing up on ordinary UI, the burn
 * counters stop feeling like the most important thing on the page.
 */
export const COLORS = {
  pitch: "#04070E", deep: "#070C18", panel: "#0C1424", panel2: "#111B2E",
  line: "#1C2B45", lineSoft: "#13203A",
  white: "#EEF3FB", mist: "#8495B2", dim: "#5D6C87",
  electric: "#4FD2FF", electric2: "#1E7FD6",
  champ: "#E6BC63", champ2: "#B8882E",
  ok: "#43E09B", crit: "#FF6B6B",
} as const;

export const FONTS = {
  display: '"Archivo","Helvetica Neue",Arial,sans-serif',
  body: '"IBM Plex Sans",-apple-system,"Segoe UI",Arial,sans-serif',
  mono: '"IBM Plex Mono",ui-monospace,Menlo,monospace',
} as const;

/** Display type is set expanded — that width is the brand's signature. */
export const DISPLAY_WIDTH = { tight: 102, normal: 116, wide: 123 } as const;
