"use client";

import { useState } from "react";
import { IconCheck } from "./icons";

const STEPS: { title: string; body: string[] }[] = [
  {
    title: "Get safe, then search once more",
    body: [
      "Check the hotel safe, every bag, jacket pockets, and the last places you used it — taxi, restaurant, tour bus. Ask the hotel front desk and your tour operator if anyone turned one in.",
      "Do this before you report it: once a passport is reported lost or stolen, it is cancelled for good. If you find it afterwards, you cannot travel on it — it has to be returned to the Government of Canada.",
    ],
  },
  {
    title: "If it was stolen, report it to local police",
    body: [
      "Go to the nearest police station and file a report. Ask for a copy — the Canadian office and your travel insurer may both want it.",
      "If it was simply lost, a police report usually isn't required, but it doesn't hurt.",
    ],
  },
  {
    title: "Report the loss to the nearest Government of Canada office",
    body: [
      "Contact the nearest Canadian embassy, high commission or consulate as soon as possible and tell them your passport is lost or stolen. This is the report that officially cancels it.",
      "Office closed, or no office nearby? Call the Emergency Watch and Response Centre in Ottawa (numbers at the top of this page) — it answers 24/7 and can direct you.",
    ],
  },
  {
    title: "Ask which document you need — replacement, temporary, or emergency",
    body: [
      "A replacement passport is the full fix, and the office abroad can take your application.",
      "A temporary passport is for an urgent, proven need to travel in less than 20 business days, after you've applied and paid for a regular passport.",
      "An emergency travel document is the last resort: one trip only — directly back to Canada, back to your country of residence, or to a place with full passport services.",
      "The office decides which you qualify for. Don't pay any fee until the office tells you to.",
    ],
  },
  {
    title: "Gather what the office will ask for",
    body: [
      "The declaration about the lost passport (form PPTC 203) — the office will give you this or tell you where to get it.",
      "Proof of Canadian citizenship (birth certificate or citizenship certificate) and a government photo ID, if you have them. Phone photos and emailed copies of your documents help the office verify you.",
      "Two passport photos meeting Canadian specifications — the office can point you to a local photographer.",
      "Your flight booking or other proof of when you need to travel.",
      "For a full replacement application abroad, you may also need a guarantor and references, as on a regular application — the office will tell you exactly what's required in your case.",
    ],
  },
  {
    title: "Pay the fees the office confirms — no more, no less",
    body: [
      "Fees are listed in the table below. Pay only after the office confirms your eligibility and instructs you to pay — never through a third-party 'passport service' website.",
    ],
  },
  {
    title: "Protect your identity",
    body: [
      "A lost passport is an identity-theft risk. Once home, watch your bank and credit accounts, and tell your bank if the passport was taken with cards or account details.",
      "If your phone was taken too, change the passwords on your email and banking from a safe device as soon as you can.",
    ],
  },
  {
    title: "If the passport turns up later",
    body: [
      "Don't use it — a reported passport stays cancelled. Return it to the nearest Government of Canada office with form PPTC 203, and travel on your replacement.",
    ],
  },
];

export function LostPassportChecklist() {
  const [done, setDone] = useState<Record<number, boolean>>({});
  const count = STEPS.filter((_, i) => done[i]).length;

  return (
    <div>
      <p className="text-sm font-semibold text-muted" aria-live="polite">
        {count} of {STEPS.length} steps done
      </p>
      <ol className="mt-4 space-y-3">
        {STEPS.map((step, i) => {
          const isDone = !!done[i];
          return (
            <li
              key={step.title}
              className={`rounded-2xl border bg-white p-5 transition-colors sm:p-6 ${
                isDone ? "border-deep/40 bg-deep-soft/30" : "border-line"
              }`}
            >
              <label className="flex cursor-pointer items-start gap-3">
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                    isDone
                      ? "border-deep bg-deep text-white"
                      : "border-line bg-white text-transparent"
                  }`}
                >
                  <IconCheck className="h-4 w-4" />
                </span>
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={isDone}
                  onChange={() =>
                    setDone((d) => ({ ...d, [i]: !d[i] }))
                  }
                />
                <span>
                  <span
                    className={`block text-lg font-bold ${
                      isDone ? "text-muted line-through" : "text-deep"
                    }`}
                  >
                    Step {i + 1}: {step.title}
                  </span>
                </span>
              </label>
              <div className="mt-3 space-y-2 pl-10">
                {step.body.map((p, j) => (
                  <p key={j} className="text-[15px] leading-relaxed text-ink/90">
                    {p}
                  </p>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
