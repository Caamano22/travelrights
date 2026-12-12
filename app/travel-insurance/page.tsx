import type { Metadata } from "next";
import { InsuranceTool } from "@/components/InsuranceTool";

export const metadata: Metadata = {
  title: "Travel insurance for Canadians: do you need it? — travelrights.ca",
  alternates: { canonical: "/travel-insurance" },
  description:
    "A plain verdict in five questions: whether you need travel medical insurance for your trip, whether you may already be covered by a credit card or employer plan, and what to check before you rely on it. The verdict is never a sales pitch. General information, not insurance advice.",
};

export default function TravelInsurancePage() {
  return <InsuranceTool />;
}
