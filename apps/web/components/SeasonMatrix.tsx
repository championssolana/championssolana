import { clubsByPot, isEliminated } from "@champions/config";

/**
 * Four rows of nine — the pots as a floodlight bank, each cell lit in its
 * club's colour. As clubs go out their lights go dark. It is the only
 * decorative element on the site, and it encodes something true.
 */
export function SeasonMatrix() {
  return (
    <div>
      {clubsByPot().map(({ pot, clubs }) => (
        <div className="mrow" key={pot}>
          <b>POT {pot}</b>
          {clubs.map((club) => (
            <i
              key={club.id}
              className="mc"
              title={club.name}
              data-out={isEliminated(club)}
              style={{ ["--c" as string]: club.colors.primary }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
