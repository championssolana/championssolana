# Club logo files

Drop a file named after the club's `id` from `packages/config/src/clubs.ts`:

    galatasaray.svg
    real-madrid.svg
    bodo-glimt.svg

SVG is preferred. PNG works too — use 256×256 with a transparent background,
and set `crest.file` to `"<id>.png"` for that club.

A club with no file here falls back automatically to a mark generated from its
colours and kit pattern, so a missing file never breaks the page.
