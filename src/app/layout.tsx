import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { PROFILE } from "@/lib/data";
import Script from "next/script";
import "./globals.css";

const GA_ID = "G-V3B8Q3V8JL";

// next/font downloads these at build time and serves them from this site (no runtime CDN).
const sans = Inter_Tight({ subsets: ["latin"], variable: "--f-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap" });

const title = `${PROFILE.name} — ${PROFILE.role}`;
export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.website),
  title,
  description: PROFILE.resumeSummary.split(". ")[0] + ".",
  openGraph: { title, images: ["/og.jpg"], type: "website" },
  twitter: { card: "summary_large_image", title, images: ["/og.jpg"] },
  icons: { icon: [{ url: "/favicon-32.png", sizes: "32x32" }, { url: "/favicon-48.png", sizes: "48x48" }], apple: "/apple-touch-icon.png" },
};
export const viewport: Viewport = { themeColor: "#0b0b0c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        {children}
        {/* Google Analytics (GA4) — loaded after hydration so it never blocks LCP */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}</Script>
      </body>
    </html>
  );
}
