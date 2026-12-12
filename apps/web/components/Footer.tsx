import Link from "next/link";
import { BRANDING } from "@champions/config";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fcols">
          <div>
            <Link className="brand" href="/"><span className="dot" />CHAMPIONS</Link>
            <p style={{ color: "var(--mist)", fontSize: "0.88rem", maxWidth: "32ch", margin: "14px 0 0" }}>
              {BRANDING.tagline.join(" ")}
            </p>
          </div>
          <div>
            <h4>Project</h4>
            <ul>
              <li><Link href="/clubs">Clubs</Link></li>
              <li><Link href="/#mech">Buyback &amp; burn</Link></li>
              <li><Link href="/proof">Proof</Link></li>
              <li><Link href="/treasury">Treasury</Link></li>
            </ul>
          </div>
          <div>
            <h4>Verify</h4>
            <ul>
              <li><Link href="/proof">Burn history</Link></li>
              <li><Link href="/treasury">Treasury wallet</Link></li>
              <li><Link href="/about">About &amp; risk</Link></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <p><b>{BRANDING.disclaimer}</b></p>
          <p>{BRANDING.riskStatement}</p>
        </div>
      </div>
    </footer>
  );
}
