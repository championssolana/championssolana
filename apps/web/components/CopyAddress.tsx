"use client";

import { useState } from "react";
import { shortAddress } from "@/lib/format";

/**
 * Contract address with one-tap copy.
 *
 * Mobile users hit this constantly, so the whole row is the target (54px tall)
 * rather than a small icon, and the confirmation replaces the action label in
 * place so nothing moves.
 */
export function CopyAddress({
  address,
  label = "Contract address",
}: {
  address: string | null;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  if (!address) {
    return (
      <div className="ca" aria-disabled="true">
        <div className="ca-body"><span>{label}</span><code>Not deployed yet</code></div>
        <span className="ca-act" style={{ color: "var(--dim)" }}>Soon</span>
      </div>
    );
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(address!);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" className="ca" onClick={copy} title={address}>
      <div className="ca-body"><span>{label}</span><code>{shortAddress(address, 10, 10)}</code></div>
      <span className="ca-act" data-copied={copied}>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
