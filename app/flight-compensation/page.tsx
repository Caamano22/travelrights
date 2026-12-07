import type { Metadata } from "next";
import { FlightCompTool } from "@/components/FlightCompTool";

export const metadata: Metadata = {
  title: "Flight compensation checker — travelrights.ca",
  description:
    "Was your flight delayed? Check what you're owed under Canada's APPR ($400/$700/$1,000), EU261 (€250/€400/€600), UK261, or US refund rules — and the exact steps to claim it yourself and keep 100%. Free. General information, not legal advice.",
};

export default function FlightCompensationPage() {
  return <FlightCompTool />;
}
