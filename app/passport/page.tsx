import type { Metadata } from "next";
import { PassportTool } from "@/components/PassportTool";

export const metadata: Metadata = {
  title: "Canadian passport renewal, urgent & first passport finder — travelrights.ca",
  alternates: { canonical: "/passport" },
  description:
    "First passport, renewal, child passport, urgent or express pickup, lost, stolen or damaged — the Canadian route for your situation: where to apply, the service standard, the fees and what to bring. Free. General information, not legal advice.",
};

export default function PassportPage() {
  return <PassportTool />;
}
