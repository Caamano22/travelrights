import type { Metadata } from "next";
import Link from "next/link";
import { FlightCompTool } from "@/components/FlightCompTool";

export const metadata: Metadata = {
  title: "Flight delay compensation Canada (APPR): $400–$1,000 checker — travelrights.ca",
  alternates: { canonical: "/flight-compensation" },
  description:
    "Was your flight delayed? Check what you're owed under Canada's APPR ($400/$700/$1,000), EU261 (€250/€400/€600), UK261, or US refund rules — and the exact steps to claim it yourself and keep 100%. Free. General information, not legal advice.",
};

export default function FlightCompensationPage() {
  return (
    <>
      <FlightCompTool />
      <p className="mx-auto mt-6 max-w-3xl px-4 text-[15px] leading-relaxed text-muted sm:px-6">
        Flying to the UK on a claim — or just for the trip? Most
        Canadians now need a{" "}
        <Link
          href="/country/united-kingdom"
          className="font-bold text-accent-dark underline underline-offset-2 hover:text-deep"
        >
          UK ETA before they can board
        </Link>{" "}
        (£20, applied for on the official app or GOV.UK). No ETA, no
        flight — check the UK guide before you book.
      </p>
    </>
  );
}
