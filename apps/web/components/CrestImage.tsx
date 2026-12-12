"use client";

import { useState } from "react";

/**
 * A logo file with the generated mark underneath it.
 *
 * The fallback is rendered first and the image sits on top, so a club whose
 * file is missing or fails to load shows its mark rather than a broken-image
 * icon — and there is no flash of empty space while the file loads.
 */
export function CrestImage({
  src, size, fallbackSvg,
}: { src: string; size: number; fallbackSvg: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <span
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, lineHeight: 0 }}
        dangerouslySetInnerHTML={{ __html: fallbackSvg }}
      />
      {!failed && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={src}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          style={{ position: "relative", width: "100%", height: "100%", objectFit: "contain" }}
        />
      )}
    </>
  );
}
