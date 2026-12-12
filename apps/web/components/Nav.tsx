"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/clubs", label: "Clubs" },
  { href: "/proof", label: "Proof" },
  { href: "/treasury", label: "Treasury" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="nav">
      <div className="wrap nav-in">
        <Link className="brand" href="/"><span className="dot" />CHAMPIONS</Link>
        <div className="navlinks">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} data-active={pathname === l.href || pathname.startsWith(l.href + "/")}>
              {l.label}
            </Link>
          ))}
        </div>
        <Link className="navcta" href="/#champ">Buy $CHAMP</Link>
      </div>
    </nav>
  );
}
