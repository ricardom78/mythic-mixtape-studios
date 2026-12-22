import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://www.mythicmixtapestudios.com";
const siteTitle = "Mythic Mixtape Studios™ — Creative Media & Entertainment";
const siteDescription =
  "Mythic Mixtape Studios™ is an independent, multigenre creative entertainment studio exploring music, cinematic storytelling, animation, puppetry, science fiction, fantasy, surreal comedy, and speculative philosophy. Same Planet. Different Frequency.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Mythic Mixtape Studios™",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/channel-logo.png",
        width: 512,
        height: 512,
        alt: "Mythic Mixtape Studios™ logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/channel-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050308",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${orbitron.variable} ${rajdhani.variable} antialiased`}>
        <div className="site-atmosphere" aria-hidden="true" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
