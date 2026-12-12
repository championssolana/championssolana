import type { Metadata, Viewport } from "next";
import { BRANDING } from "@champions/config";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/env";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${BRANDING.projectName} — ${BRANDING.tagline.join(" ")}`,
    template: `%s — ${BRANDING.projectName}`,
  },
  description: BRANDING.shortPitch,
  openGraph: {
    title: `${BRANDING.projectName} — ${BRANDING.tagline.join(" ")}`,
    description: BRANDING.shortPitch,
    url: SITE.url,
    siteName: BRANDING.projectName,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: BRANDING.projectName, description: BRANDING.shortPitch },
};

export const viewport: Viewport = { themeColor: "#04070E", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <div className="bg" aria-hidden="true">
          <div className="lamp l1" /><div className="lamp l2" /><div className="lamp l3" />
          <div className="mesh" /><div className="sweep" /><div className="grain" />
        </div>
        <div className="page">
          <Nav />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
