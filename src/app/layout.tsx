import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "S Dental Plus | Specijalistička Stomatološka Ordinacija Zrenjanin",
  description:
    "S Dental Plus (Dr Siniša Drndarski i Dr Vladislava Grozdanov) – savremena i bezbolna stomatologija u Zrenjaninu, Jug Bogdana 14. Oralna hirurgija, implantologija, protetika, ortodoncija, parodontologija i dečija stomatologija. Besplatni pregledi i konsultacije.",
  keywords:
    "S Dental Plus, S Dental Clinic Drndarski, stomatolog Zrenjanin, oralna hirurgija Zrenjanin, zubar Zrenjanin, Dr Siniša Drndarski, Dr Vladislava Grozdanov, bezbolna stomatologija",
  openGraph: {
    title: "S Dental Plus | Savremena i bezbolna stomatologija u Zrenjaninu",
    description:
      "Savremena stomatološka ordinacija u Zrenjaninu (Jug Bogdana 14). Besplatni pregledi i konsultacije. Zakažite termin kod Dr Siniše Drndarskog i Dr Vladislave Grozdanov.",
    type: "website",
    locale: "sr_RS",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
