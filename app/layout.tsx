import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "travelrights.ca — Before you go, and when it goes wrong.",
  description:
    "Plain-language travel tools for Canadians: check flight-delay compensation, baggage deadlines, passport routes and country advisories — before you go, and when it goes wrong. General information, not legal advice. Free to use.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://travelrights.ca",
  ),
  openGraph: {
    title: "travelrights.ca — Before you go, and when it goes wrong.",
    description:
      "Flight compensation, baggage rights, passport help and country snapshots for Canadian travellers. Free.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${sourceSerif.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
