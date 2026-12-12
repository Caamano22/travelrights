import type { Metadata } from "next";
import { BaggageTool } from "@/components/BaggageTool";

export const metadata: Metadata = {
  title: "Lost, delayed or damaged baggage: airline claim deadlines — travelrights.ca",
  alternates: { canonical: "/baggage" },
  description:
    "Damaged, delayed or lost checked baggage? The Montreal Convention caps airline liability at 1,519 SDR — but the notice deadlines are 7 days (damage) and 21 days (delay). Check your deadline and what to do. Free. General information, not legal advice.",
};

export default function BaggagePage() {
  return <BaggageTool />;
}
