import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://freemindbkk.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FREEMIND BKK — Cocktails, Conversations & Nights Worth Remembering",
    template: "%s — FREEMIND BKK",
  },
  description:
    "Freemind BKK is a sophisticated cocktail bar in Bangkok created for curious minds, crafted drinks, intimate nights, and stories worth remembering.",
  openGraph: {
    title: "FREEMIND BKK — Cocktails, Conversations & Nights Worth Remembering",
    description:
      "Freemind BKK is a sophisticated cocktail bar in Bangkok created for curious minds, crafted drinks, intimate nights, and stories worth remembering.",
    url: siteUrl,
    siteName: "FREEMIND BKK",
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/photos/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FREEMIND BKK",
    description: "Free your mind.",
    images: ["/images/photos/og-image.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-obsidian text-cream antialiased">
        {children}
      </body>
    </html>
  );
}
