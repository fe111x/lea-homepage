import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import SkipLink from "@/components/SkipLink";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lea Luna Holzinger — Sprecherin & Moderatorin",
  description:
    "Zertifizierte Sprecherin und erfahrene Moderatorin aus Wien. Event-Moderation, Mediation, professionelle Stimmarbeit und Workshops.",
  keywords: [
    "Moderatorin Wien",
    "Sprecherin",
    "Event-Moderation",
    "Mediation",
    "Konferenzmoderation",
    "Off-Sprecherin",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body className="antialiased">
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
