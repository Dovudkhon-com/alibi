import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const dmSans = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--font-dm",
  weight: "100 900",
});
const fredoka = localFont({
  src: "../node_modules/@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2",
  variable: "--font-fredoka",
  weight: "300 700",
});

const title = "Alibi — Realistic & Silly Excuse Generator";
const description =
  "Need an excuse for work, school, friends, the gym or family? Choose realistic or silly, generate an excuse and copy it in one click. Free, no sign-up.";
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.SITE_URL || (domain && `https://${domain}`);
const images = siteUrl
  ? [{
      url: new URL("/share.png", siteUrl),
      width: 1200,
      height: 630,
      alt: "Alibi — Need an excuse? A spy in sunglasses hides behind a newspaper.",
    }]
  : undefined;

export const viewport: Viewport = { themeColor: "#f5f9ff" };

export const metadata: Metadata = {
  title,
  description,
  alternates: siteUrl ? { canonical: siteUrl } : undefined,
  openGraph: {
    type: "website",
    siteName: "Alibi",
    title,
    description,
    url: siteUrl,
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fredoka.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
