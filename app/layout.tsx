import type { Metadata, Viewport } from "next";
import { Alex_Brush, Cormorant_Garamond, Inter, Pinyon_Script } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const script = Alex_Brush({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-alex-brush",
});

const tagline = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saiandharshiwedding.in"),
  title: "Sai & Harshitha | Wedding",
  description: "Sai & Harshitha are getting married. Join us to celebrate.",
  openGraph: {
    title: "Sai & Harshitha",
    description: "Join us to celebrate Sai & Harshitha's wedding.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf5ec",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${script.variable} ${tagline.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
