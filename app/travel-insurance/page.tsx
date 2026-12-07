import type { Metadata } from "next";
import { InsuranceTool } from "@/components/InsuranceTool";

export const metadata: Metadata = {
  title: "Should I get travel insurance? — travelrights.ca",
  description:
    "A plain verdict in five questions: whether you need travel medical insurance for your trip, whether you may already be covered by a credit card or employer plan, and what to check before you rely on it. No sales, no affiliate links. General information, not insurance advice.",
};

export default function TravelInsurancePage() {
  return <InsuranceTool />;
}
