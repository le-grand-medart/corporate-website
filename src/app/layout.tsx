
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SiteBackground from "@/components/SiteBackground";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://legrandmedart.com"),

  title: {
    default:
      "LE GRAND MEDART LTD | One Institution. Ten Divisions. One Greater Impact.",
    template: "%s | LE GRAND MEDART LTD",
  },

  description:
    "Discover LE GRAND MEDART LTD, a Kenyan multidisciplinary institution advancing healthcare, education, innovation, creativity and sustainable development through ten divisions and twelve institutional pillars.",

  applicationName: "LE GRAND MEDART LTD",

  keywords: [
    "LE GRAND MEDART",
    "LE GRAND MEDART LTD",
    "Kenyan multidisciplinary institution",
    "Healthcare",
    "Education",
    "Innovation",
    "Creativity",
    "Sustainable development",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "LE GRAND MEDART LTD | One Institution. Ten Divisions. One Greater Impact.",
    description:
      "Where compassionate care and service excellence meet innovation and creativity for a sustainable future.",
    url: "https://legrandmedart.com",
    siteName: "LE GRAND MEDART LTD",
    locale: "en_KE",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  twitter: {
    card: "summary_large_image",
    title: "LE GRAND MEDART LTD",
    description:
      "One Institution. Ten Divisions. One Greater Impact.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SiteBackground />
        {children}
      </body>
    </html>
  );
}
