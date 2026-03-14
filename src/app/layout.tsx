import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pecos Jane Vintage | Curated High-End Vintage in Austin, TX",
  description:
    "As featured in Vogue. Curated high-end vintage clothing in East Austin — western fringe, designer pieces, vintage furs, boots & more. Open daily 11-5.",
  keywords: [
    "vintage clothing Austin",
    "high-end vintage",
    "western wear Austin",
    "designer vintage",
    "East Austin vintage store",
    "Pecos Jane Vintage",
    "vintage boots",
    "vintage fur coats",
  ],
  openGraph: {
    title: "Pecos Jane Vintage | Curated High-End Vintage in Austin, TX",
    description:
      "As featured in Vogue. Curated high-end vintage clothing in East Austin.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
