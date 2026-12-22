import type { Metadata } from "next";
import { Bebas_Neue, EB_Garamond, Nunito_Sans } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import "./globals.css";

const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raúl Acuña Ruiz | Marine biologist · Reef data & field",
  description:
    "PADI Rescue Diver · coral bleaching TFM · ODP · IMR Dauin (May) · San Juan port fish market · TFM utility demo. Portfolio aimed at reef restoration and guest education.",
  keywords: [
    "marine biologist",
    "coral bleaching",
    "PADI Rescue Diver",
    "reef restoration",
    "Reefscapers",
    "IMR Dauin",
    "Ocean Data Platform",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${nunito.variable} ${ebGaramond.variable} ${bebasNeue.variable} font-sans`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
