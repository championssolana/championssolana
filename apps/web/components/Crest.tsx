import { monogramSvg, type Club } from "@champions/core";
import { crestPath } from "@champions/config";
import { CrestImage } from "./CrestImage";

/**
 * A club mark.
 *
 * Until BRANDING.useLogoFiles is switched on, every club shows a mark
 * generated from its real colours and kit pattern — inline SVG, so 36 of them
 * cost zero network requests. Once logos are in place the file is preferred
 * and the generated mark stays underneath as the fallback, so adding logos one
 * at a time never produces a broken image.
 */
export function Crest({ club, size = 52 }: { club: Club; size?: number }) {
  const svg = monogramSvg({
    ticker: club.ticker,
    primary: club.colors.primary,
    secondary: club.colors.secondary,
    ink: club.ink,
    size,
    titled: false,
    ...(club.crest.pattern ? { pattern: club.crest.pattern } : {}),
  });

  const logo = crestPath(club);
  const style = { width: size, height: size, ["--c" as string]: club.colors.primary };

  if (!logo) {
    return <span className="crest" style={style} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
  }
  return (
    <span className="crest crest-logo" style={style} aria-hidden="true">
      <CrestImage src={logo} size={size} fallbackSvg={svg} />
    </span>
  );
}
