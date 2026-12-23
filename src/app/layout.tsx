// src/app/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.legrandmedart.com"),
  title: {
    default: "LE GRAND MEDART | One Institution. Ten Divisions. One Greater Impact.",
    template: "%s | LE GRAND MEDART",
  },
  description:
    "LE GRAND MEDART is a Kenyan multidisciplinary institution of ten divisions and twelve pillars — where compassionate care and service excellence meet innovation and creativity for a sustainable future.",
  keywords: [
    "LE GRAND MEDART",
    "Le Grand Healthcare",
    "Français Connect Kenya",
    "Le Grand Finance",
    "Le Grand Artemis",
    "Le Grand Global Health Assurance",
    "Nairobi institution",
  ],
  openGraph: {
    title: "LE GRAND MEDART | One Institution. Ten Divisions. One Greater Impact.",
    description:
      "Where compassionate care and service excellence meet innovation and creativity for a sustainable future.",
    url: "https://www.legrandmedart.com",
    siteName: "LE GRAND MEDART",
    locale: "en_KE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}