import type { Metadata } from "next";
import Script from "next/script";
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
  title: "TravelRights Canada: flight compensation, passports, advisories",
  description:
    "Plain-language travel tools for Canadians: check flight-delay compensation, baggage deadlines, passport routes and country advisories — before you go, and when it goes wrong. General information, not legal advice. Free to use.",
  // www is the canonical host (the apex 308-redirects to it).
  metadataBase: new URL("https://www.travelrights.ca"),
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
        <Script id="travelpayouts-drive" strategy="beforeInteractive">
          {`(function () {
  var script = document.createElement("script");
  script.async = 1;
  script.setAttribute("data-cmp-ab", "2");
  script.src = "https://emrld.ltd/NjEzNjI2.js?t=613626";
  document.head.appendChild(script);
})();`}
        </Script>
      </body>
    </html>
  );
}
