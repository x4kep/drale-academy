import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DRA - Drale Running Academy | Trener trčanja za trkače svih nivoa",
  description:
    "Draško Stanković - sertifikovani trener trčanja od 2016. Individualni, grupni i online treninzi za trkače svih nivoa. Pripreme za maraton, polumaraton i Ironman.",
  keywords: [
    "trener trčanja",
    "Beograd",
    "trening trčanja",
    "maraton priprema",
    "online trening",
    "Draško Stanković",
    "DRA Running Academy",
  ],
  openGraph: {
    title: "DRA - Drale Running Academy",
    description: "Trener trčanja za trkače svih nivoa ⚡️",
    url: "https://dralerunning.com",
    siteName: "DRA - Drale Running Academy",
    locale: "sr_RS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DRA - Drale Running Academy",
    description: "Trener trčanja za trkače svih nivoa ⚡️",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "DRA - Drale Running Academy",
  description: "Trener trčanja za trkače svih nivoa. Individualni, grupni i online treninzi.",
  url: "https://dralerunning.com",
  telephone: "",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Beograd",
    addressCountry: "RS",
  },
  sameAs: ["https://www.instagram.com/drale.running.academy/"],
  founder: {
    "@type": "Person",
    name: "Draško Stanković",
    jobTitle: "Trener trčanja",
    description: "Sertifikovani profesor fizičkog vaspitanja i trener trčanja od 2016. godine.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
