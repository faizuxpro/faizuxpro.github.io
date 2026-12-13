import type { Metadata } from "next";
import {
  Familjen_Grotesk,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Mr_Dafoe,
  Playfair_Display,
  Syne,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const familjenGrotesk = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const mrDafoe = Mr_Dafoe({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shipaiwith.me"),
  title: "Faizul Hassan — AI Product Designer & Design Engineer",
  description:
    "Ten years of product and visual design craft; now conceiving, specifying, and shipping AI-native software products from 0 to 1.",
  openGraph: {
    title: "Faizul Hassan — AI Product Designer & Design Engineer",
    description:
      "Founder and designer of Guestnix and Musawwir AI. Ten years of UX/UI and product craft, shipping human-in-the-loop AI products.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Faizul Hassan, AI Product Designer & Design Engineer" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${familjenGrotesk.variable} ${instrumentSerif.variable} ${playfairDisplay.variable} ${mrDafoe.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
