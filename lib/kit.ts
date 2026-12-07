/**
 * Claim Kit content and letter builders.
 *
 * Every amount, deadline and rule stated in these documents comes from
 * lib/travel.ts — the APPR / EU261 / UK261 tables, the US DOT refund
 * rule summary and the Montreal Convention baggage figures verified
 * there. Nothing is added from anywhere else; where travel.ts has no
 * verified figure (Canada's separate denied-boarding scale, US
 * denied-boarding amounts), the letter claims the prescribed amount
 * without naming one, and the kit says so on screen.
 *
 * The builders are pure functions of the visitor's own inputs and run
 * in the browser — nothing typed into the kit is sent or stored.
 */

import {
  APPR,
  BAGGAGE,
  EU261,
  UK261,
  UK261_LONG_REDUCED,
  type CarrierSize,
  type DelayBand,
  type DistanceBand,
  type RegimeId,
} from "./travel";

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
/* ------------------------------------------------------------------ */

/** The visitor's text, or a bracketed placeholder so the letter still reads. */
function v(value: string, placeholder: string): string {
  const t = value.trim();
  return t ? t : placeholder;
}

function formatLong(d: Date): string {
  return d.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Parse a yyyy-mm-dd date input at midday UTC to avoid timezone drift. */
function parseDate(value: string): Date | null {
  if (!value) return null;
  const d = new Date(`${value}T12:00:00Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

function addDays(d: Date, days: number): Date {
  const out = new Date(d);
  out.setUTCDate(out.getUTCDate() + days);
  return out;
}

function daysBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

function fmtUTC(d: Date): string {
  return d.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function letterHead(
  date: Date,
  name: string,
  email: string,
  recipient: string,
  subject: string,
): string {
  return [
    formatLong(date),
    "",
    v(name, "[Your full name]"),
    v(email, "[Your email address]"),
    "",
    recipient,
    "",
    `Re: ${subject}`,
    "",
    "Dear Sir or Madam,",
  ].join("\n");
}

function letterTail(name: string): string {
  return ["Yours faithfully,", v(name, "[Your full name]")].join("\n");
}

const BAND_TEXT: Record<DelayBand, string> = {
  under3: "under 3 hours",
  "3to6": "3 to under 6 hours",
  "6to9": "6 to under 9 hours",
  "9plus": "9 hours or more",
};

const DIST_TEXT: Record<DistanceBand, string> = {
  short: "1,500 km or less",
  medium: "1,500–3,500 km",
  long: "more than 3,500 km",
};

/* ------------------------------------------------------------------ */
/* 1. Flight claim letter                                              */
/* ------------------------------------------------------------------ */

export type FlightEvent = "delay" | "cancellation" | "denied-boarding";

export const FLIGHT_EVENTS: { id: FlightEvent; label: string }[] = [
  { id: "delay", label: "Long delay" },
  { id: "cancellation", label: "Cancellation" },
  { id: "denied-boarding", label: "Denied boarding" },
];

export interface FlightLetterFields {
  name: string;
  email: string;
  airline: string;
  flightNumber: string;
  flightDate: string;
  from: string;
  to: string;
  event: FlightEvent;
  regime: RegimeId;
  size: CarrierSize;
  delayBand: DelayBand;
  distance: DistanceBand;
  extraCosts: string;
  ticketPrice: string;
  date: Date;
}

export interface BuiltLetter {
  text: string;
  /** On-screen explanation of a judgement call in the letter, if any. */
  note: string | null;
}

/** The compensation figure the letter names, or null when none is named. */
function flightAmount(f: FlightLetterFields): string | null {
  if (f.regime === "US") return null;
  if (f.delayBand === "under3" && f.event !== "denied-boarding") return null;
  if (f.regime === "CA") {
    if (f.event === "denied-boarding") return null;
    const n = APPR[f.size][f.delayBand];
    return n ? `$${n}` : null;
  }
  if (f.regime === "EU") return `€${EU261[f.distance]}`;
  // UK — the reduced long-haul figure applies to arrival delays of
  // 3–4 hours, not to denied boarding.
  const n =
    f.distance === "long" &&
    f.delayBand === "3to6" &&
    f.event !== "denied-boarding"
      ? UK261_LONG_REDUCED
      : UK261[f.distance];
  return `£${n}`;
}

export function buildFlightLetter(f: FlightLetterFields): BuiltLetter {
  const amount = flightAmount(f);
  const flight = v(f.flightNumber, "[flight number]");
  const date = v(f.flightDate, "[flight date]");
  const from = v(f.from, "[departure airport]");
  const to = v(f.to, "[destination]");
  const airline = v(f.airline, "[Airline]");

  const narrative =
    f.event === "delay"
      ? `On ${date} I travelled on flight ${flight} from ${from} to ${to}. The flight arrived at ${to} ${BAND_TEXT[f.delayBand]} late.`
      : f.event === "cancellation"
        ? `On ${date} I was booked to travel on flight ${flight} from ${from} to ${to}. The flight was cancelled, and I arrived at ${to} ${BAND_TEXT[f.delayBand]} later than my original scheduled arrival.`
        : `On ${date} I was booked to travel on flight ${flight} from ${from} to ${to}. I held a confirmed booking and checked in on time, but I was denied boarding against my will.`;

  let subject: string;
  let basis: string;
  let note: string | null = null;

  if (f.regime === "CA") {
    subject = `Compensation claim under the Air Passenger Protection Regulations — flight ${flight}, ${date}`;
    if (f.event === "denied-boarding") {
      basis =
        "Under the Air Passenger Protection Regulations (APPR), a passenger who is denied boarding against their will, for reasons within the carrier's control, is entitled to compensation, the amount of which depends on the length of the resulting delay to the final destination. I am claiming the compensation the APPR prescribes for this denied boarding.\n\n" +
        "The APPR requires you to pay the compensation, or explain in writing why you will not, within 30 days of receiving this claim. Please do so.";
      note =
        "Canada's denied-boarding compensation is a separate APPR scale from the delay amounts in the free checker, so this letter claims the prescribed amount without naming a figure. The airline must still respond within 30 days.";
    } else if (amount) {
      basis =
        `Under section 19 of the Air Passenger Protection Regulations (APPR), ${f.size === "large" ? "a large carrier" : "a small carrier"} owes each passenger ${amount} when a flight arrives ${BAND_TEXT[f.delayBand]} late for reasons within the carrier's control that are not required for safety. I am claiming ${amount} for this flight. This claim is made within the one-year limit the APPR sets for claiming.\n\n` +
        "The APPR requires you to pay the compensation, or explain in writing why you will not, within 30 days of receiving this claim. Please do so, and confirm in writing how and when payment will be made.";
    } else {
      basis =
        "Because my arrival delay was under 3 hours, no set compensation amount applies under the APPR. I am writing to ask you to reimburse the reasonable expenses the disruption caused, set out below, and to explain in writing what you will do about them.";
      note =
        "Under 3 hours there is no set APPR compensation — this letter asks for your expenses back instead. Fill in the extra-costs box with what the delay cost you.";
    }
  } else if (f.regime === "EU") {
    subject = `Compensation claim under Regulation (EC) No 261/2004 — flight ${flight}, ${date}`;
    if (amount) {
      basis =
        `Under Regulation (EC) No 261/2004, compensation for a flight of ${DIST_TEXT[f.distance]} is ${amount} per passenger${f.event === "denied-boarding" ? ", and that amount applies to passengers denied boarding against their will" : " where the arrival delay reaches 3 hours or more"}. I am claiming ${amount} for this flight.\n\n` +
        "If you contend the disruption was caused by extraordinary circumstances, it is for the airline to prove that; ordinary technical problems with the aircraft do not qualify.\n\n" +
        `Please pay ${amount} and confirm in writing. I would ask for your response within 30 days.`;
    } else {
      basis =
        "My arrival delay was under 3 hours, so no compensation is payable under Regulation (EC) No 261/2004. During the wait, however, I was owed care — meals and refreshments in reasonable relation to the waiting time. I am claiming reimbursement of the expenses set out below, which that care should have covered.";
      note =
        "Under 3 hours there is no EU261 compensation — this letter claims back the care expenses the airline should have covered during the wait.";
    }
  } else if (f.regime === "UK") {
    subject = `Compensation claim under UK261 — flight ${flight}, ${date}`;
    if (amount) {
      const reduced =
        f.distance === "long" &&
        f.delayBand === "3to6" &&
        f.event !== "denied-boarding";
      basis =
        `Under UK261 (the UK version of Regulation (EC) No 261/2004), compensation for a flight of ${DIST_TEXT[f.distance]} is ${amount} per passenger${f.event === "denied-boarding" ? ", and that amount applies to passengers denied boarding against their will" : " where the arrival delay reaches 3 hours or more"}. I am claiming ${amount} for this flight.` +
        (reduced
          ? `\n\nOn flights over 3,500 km, UK261 sets £${UK261_LONG_REDUCED} where the arrival delay is 3 to 4 hours and £${UK261[f.distance]} where it reaches 4 hours or more. If your records show my arrival delay reached 4 hours, I claim £${UK261[f.distance]} instead.`
          : "") +
        "\n\nNo compensation is payable for extraordinary circumstances, but the airline must show that is what happened; ordinary technical faults usually do not count.\n\n" +
        `Please pay the amount claimed and confirm in writing. I would ask for your response within 30 days.`;
      if (reduced) {
        note =
          "Your 3-to-6-hour band straddles the UK261 long-haul line: £260 for a 3–4 hour arrival delay, £520 from 4 hours. The letter claims £260 and reserves the £520 if the recorded delay reached 4 hours.";
      }
    } else {
      basis =
        "My arrival delay was under 3 hours, so no compensation is payable under UK261. During a long wait I was still owed care — food, drink and, if needed, a hotel. I am claiming reimbursement of the expenses set out below, which that care should have covered.";
      note =
        "Under 3 hours there is no UK261 compensation — this letter claims back the care expenses the airline should have covered during the wait.";
    }
  } else {
    // US — refund request only. US rules have no delay compensation,
    // and the letter says so rather than implying otherwise.
    subject = `Refund request under the US DOT automatic refund rule — flight ${flight}, ${date}`;
    const facts =
      f.event === "cancellation"
        ? "My flight was cancelled and I chose not to travel."
        : f.event === "denied-boarding"
          ? "I was denied boarding against my will, and I am also asking you to confirm the compensation and refund due under the US Department of Transportation's denied-boarding rules."
          : "My flight was significantly changed — a departure or arrival moved by 3 hours or more on a domestic flight, or 6 hours or more on an international flight, a change of airport, added connections, or a downgrade in cabin — and I chose not to travel.";
    basis =
      "The United States has no delay-compensation rule, and I am not claiming any. What US rules do guarantee is a refund: under the US Department of Transportation's automatic refund rule, if a flight is cancelled or significantly changed and the passenger chooses not to travel, the airline must refund the ticket to the original form of payment — within 7 business days for credit-card payments and 20 days for other payment methods — and must not substitute a voucher or credit unless the passenger agrees to it.\n\n" +
      facts +
      `\n\nPlease refund ${v(f.ticketPrice, "the full ticket price")} to my original form of payment and confirm in writing when it has been processed.`;
    if (f.event === "denied-boarding") {
      note =
        "US denied-boarding compensation exists under DOT rules, but the amount depends on how late the replacement flight arrived and is not part of this kit's verified figures — so the letter asks the airline to confirm what is due without naming an amount.";
    } else {
      note =
        "US rules have no delay compensation at all — this letter is a refund request under the DOT's automatic refund rule, which is the strong right US passengers do have.";
    }
  }

  const costs = f.extraCosts.trim()
    ? `\n\nThe disruption also left me out of pocket, as follows:\n${f.extraCosts.trim()}\nI have kept the receipts and can provide copies.${amount ? " These costs are separate from the compensation claimed above." : ""}`
    : "";

  const text = [
    letterHead(f.date, f.name, f.email, `${airline} — Customer Relations`, subject),
    "",
    narrative,
    "",
    basis + costs,
    "",
    "I have kept my booking confirmation, boarding passes and the airline's messages about this flight, and can provide copies on request.",
    "",
    letterTail(f.name),
  ].join("\n");

  return { text, note };
}

/* ------------------------------------------------------------------ */
/* 2. Baggage claim letter — Montreal Convention                       */
/* ------------------------------------------------------------------ */

export type BaggageSituation = "damaged" | "delayed" | "lost";

export const BAGGAGE_SITUATIONS: { id: BaggageSituation; label: string }[] = [
  { id: "damaged", label: "Damaged bag" },
  { id: "delayed", label: "Delayed bag" },
  { id: "lost", label: "Lost bag" },
];

export interface BaggageLetterFields {
  name: string;
  email: string;
  airline: string;
  flightNumber: string;
  /** yyyy-mm-dd from a date input. */
  flightDate: string;
  situation: BaggageSituation;
  /** yyyy-mm-dd — date the damaged bag was received, or the delayed bag was delivered. */
  eventDate: string;
  pir: string;
  description: string;
  value: string;
  /** "Today", captured on the client at midday UTC, like the free baggage tool. */
  today: Date;
}

export interface BaggageLetter {
  text: string;
  /** The deadline headline, mirroring the free baggage checker's wording. */
  deadline: { headline: string; passed: boolean } | null;
}

const CAP_TEXT = `${BAGGAGE.capSDR.toLocaleString("en-CA")} SDR per passenger (roughly $2,800 CAD, depending on the exchange rate)`;

export function buildBaggageLetter(f: BaggageLetterFields): BaggageLetter {
  const flight = v(f.flightNumber, "[flight number]");
  const airline = v(f.airline, "[Airline]");
  const flightDate = parseDate(f.flightDate);
  const eventDate = parseDate(f.eventDate);
  const flightText = flightDate ? fmtUTC(flightDate) : "[flight date]";
  const valueText = v(f.value, "[the amount you are claiming]");
  const desc = f.description.trim();
  const pirSentence = f.pir.trim()
    ? ` The report reference (PIR) is ${f.pir.trim()}.`
    : "";

  let deadline: BaggageLetter["deadline"] = null;
  let body: string;

  if (f.situation === "damaged") {
    let timing = "";
    if (eventDate) {
      const dl = addDays(eventDate, BAGGAGE.damageNoticeDays);
      const left = daysBetween(f.today, dl);
      const passed = left < 0;
      deadline = {
        passed,
        headline: passed
          ? `The 7-day written-notice deadline was ${fmtUTC(dl)} — it has passed. The letter says so and asks the airline to accept it anyway; the 2-year limit to bring an action still applies.`
          : `Your written-notice deadline is ${fmtUTC(dl)} — ${left} day${left === 1 ? "" : "s"} left. This letter is that notice.`,
      };
      timing = passed
        ? " I am aware this complaint is sent after the 7-day period. I ask you to accept it in the circumstances, and note that the Convention's two-year limit for bringing an action, from the date of arrival, has not passed."
        : " This letter is that written complaint, sent within the 7-day period.";
    }
    body =
      `On ${flightText} I travelled on flight ${flight}. When my checked bag was returned to me${eventDate ? ` on ${fmtUTC(eventDate)}` : ""}, it was damaged.${pirSentence}\n\n` +
      `Under the Montreal Convention, the airline is liable for damage to checked baggage up to ${CAP_TEXT}. The Convention requires a written complaint within ${BAGGAGE.damageNoticeDays} days of receiving the bag for damage.${timing}\n\n` +
      `I am claiming ${valueText} — the cost of repair or, where repair is not possible, the value of the bag and its damaged contents.${desc ? ` The details: ${desc}` : ""} I have kept photographs of the damage and receipts or proof of value, and can provide copies.`;
  } else if (f.situation === "delayed") {
    let timing = "";
    if (eventDate) {
      const dl = addDays(eventDate, BAGGAGE.delayNoticeDays);
      const left = daysBetween(f.today, dl);
      const passed = left < 0;
      deadline = {
        passed,
        headline: passed
          ? `The 21-day written-notice deadline was ${fmtUTC(dl)} — it has passed. Send the claim anyway; the 2-year limit to bring an action still applies.`
          : `Your written-notice deadline is ${fmtUTC(dl)} — ${left} day${left === 1 ? "" : "s"} left to claim for the delay. This letter is that notice.`,
      };
      timing = passed
        ? " I am aware this complaint is sent after the 21-day period and ask you to accept it in the circumstances."
        : " This letter is that written complaint, sent within the 21-day period.";
    }
    body =
      `On ${flightText} I travelled on flight ${flight}. My checked bag did not arrive with me${eventDate ? ` and was delivered to me on ${fmtUTC(eventDate)}` : ""}.${pirSentence}\n\n` +
      `Under the Montreal Convention, the airline is liable for the delay of checked baggage up to ${CAP_TEXT}, and a written complaint about the delay must be made within ${BAGGAGE.delayNoticeDays} days of the bag being made available.${timing}\n\n` +
      `I am claiming ${valueText} — the reasonable interim essentials I had to buy while the bag was missing and the other costs of the delay.${desc ? ` The details: ${desc}` : ""} I have kept the itemised receipts and can provide copies.`;
  } else {
    if (flightDate) {
      const since = daysBetween(flightDate, f.today);
      const lostDate = addDays(flightDate, BAGGAGE.lostAfterDays);
      deadline = {
        passed: false,
        headline:
          since >= BAGGAGE.lostAfterDays
            ? `It has been ${since} days since your flight. A bag delayed 21 days or more can be treated as lost — this letter claims it as lost.`
            : `Your bag can be treated as lost from ${fmtUTC(lostDate)} (day 21). You can send this letter now, but the lost claim is strongest once that date passes.`,
      };
    }
    body =
      `On ${flightText} I travelled on flight ${flight}. My checked bag has not been returned to me.${pirSentence} A bag that has been delayed ${BAGGAGE.lostAfterDays} days or more can be treated as lost, and I am claiming for it as lost.\n\n` +
      `Under the Montreal Convention, the airline's liability for a lost bag and its contents is capped at ${CAP_TEXT}. I am claiming ${valueText}.${desc ? ` My inventory of the bag and its contents: ${desc}` : " I have prepared an inventory of the bag and its contents, with values and approximate purchase dates, and can provide it with receipts or bank statements where I have them."}`;
  }

  const text = [
    letterHead(
      f.today,
      f.name,
      f.email,
      `${airline} — Baggage Claims`,
      `Baggage claim under the Montreal Convention — flight ${flight}, ${flightText}`,
    ),
    "",
    body,
    "",
    "Please confirm receipt of this claim and respond in writing.",
    "",
    letterTail(f.name),
  ].join("\n");

  return { text, deadline };
}

/* ------------------------------------------------------------------ */
/* 3. Insurance denial appeal letter                                   */
/* ------------------------------------------------------------------ */

export interface AppealLetterFields {
  name: string;
  email: string;
  insurer: string;
  policyNumber: string;
  claimRef: string;
  denialDate: string;
  deniedItem: string;
  amount: string;
  reasonGiven: string;
  whyCovered: string;
  date: Date;
}

export function buildAppealLetter(f: AppealLetterFields): string {
  const insurer = v(f.insurer, "[Insurer]");
  const subject = `Appeal of claim denial — policy ${v(f.policyNumber, "[policy number]")}, claim ${v(f.claimRef, "[claim reference]")}`;

  const body =
    `On ${v(f.denialDate, "[date of the denial]")} you denied my claim for ${v(f.deniedItem, "[what was denied]")}${f.amount.trim() ? `, in the amount of ${f.amount.trim()}` : ""}. The reason given was: "${v(f.reasonGiven, "[the reason the insurer gave]")}"\n\n` +
    `Why this should be covered:\n${v(f.whyCovered, "[Set out the facts: what happened, what the policy covers, and why the denial does not fit — quote the policy wording where you can.]")}\n\n` +
    `I am asking you to reverse the denial and pay the claim${f.amount.trim() ? ` of ${f.amount.trim()}` : ""} in full. If you maintain the denial, please explain in writing which policy wording you rely on.\n\n` +
    "If we cannot resolve this between us, please treat this letter as a formal complaint and pass it to your internal ombudsman or complaint-review step, and confirm in writing what the next step is if I remain dissatisfied.";

  return [
    letterHead(f.date, f.name, f.email, `${insurer} — Claims Department`, subject),
    "",
    body,
    "",
    "Please respond in writing.",
    "",
    letterTail(f.name),
  ].join("\n");
}

/* ------------------------------------------------------------------ */
/* 4. Evidence + escalation pack                                       */
/* ------------------------------------------------------------------ */

export const EVIDENCE_CHECKLIST: string[] = [
  "Booking confirmation and e-ticket receipt — the contract everything else hangs on.",
  "Boarding passes, paper or app screenshots, for every passenger claiming.",
  "The airline's own delay or cancellation notices — app screenshots, texts and emails, including the reason the airline gave. Screenshot them the same day; they disappear.",
  "A photo of the departure board showing the delay, and a note of the actual doors-open arrival time — that is the delay the rules measure.",
  "Receipts for everything the disruption cost you: meals, hotels, ground transport, interim essentials. Itemised, not just card totals.",
  "For baggage: the property irregularity report (PIR) from the airport baggage desk, your baggage tags, photos of any damage, and an inventory of the contents with receipts or bank statements where you have them.",
  "A short timeline written the same day: scheduled and actual departure and arrival, who you spoke to, what they said.",
  "Copies of every letter and form you send the airline, with the date you sent it. The deadlines in these rules run from what you can prove you sent.",
];

export interface EscalationRoute {
  regime: string;
  steps: string[];
}

export const ESCALATION_ROUTES: EscalationRoute[] = [
  {
    regime: "Canada — APPR",
    steps: [
      "Claim with the airline first. You have 1 year from the flight to claim, and the airline must pay you or explain in writing why it won't, within 30 days.",
      "If the airline refuses or doesn't answer, file a complaint with the Canadian Transportation Agency (CTA).",
      "Be aware the CTA queue is long — complaints can take well over a year to be reviewed, which is why the direct claim, and the paper trail, matter.",
    ],
  },
  {
    regime: "Europe — EU261",
    steps: [
      "Claim directly with the airline in writing, citing Regulation (EC) No 261/2004, and give it a reasonable deadline to respond — 30 days is customary.",
      "If the airline refuses, escalate to the national enforcement body of the country the flight departed from, or use the airline's approved dispute-resolution scheme where one exists.",
    ],
  },
  {
    regime: "United Kingdom — UK261",
    steps: [
      "Claim directly with the airline in writing, citing UK261.",
      "If the airline refuses, escalate to the airline's approved alternative dispute resolution (ADR) scheme, or to the UK Civil Aviation Authority's complaint service.",
    ],
  },
  {
    regime: "United States — DOT rules",
    steps: [
      "Refunds for cancelled or significantly changed flights are automatic — check the original payment method first (7 business days for credit cards, 20 days for other methods).",
      "If you were given a voucher you didn't accept, write and ask for the cash refund the rule requires.",
      "Still stuck? File a complaint with the US Department of Transportation — airlines must respond to DOT complaints.",
    ],
  },
  {
    regime: "Baggage — Montreal Convention",
    steps: [
      "Mind the written-notice deadlines first: 7 days for damage, 21 days for delay, counted from when the bag was returned to you.",
      "If the airline refuses or lowballs a documented claim, you have 2 years from the arrival date to bring an action — small-claims court is the usual route for amounts this size.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* The 30-day follow-up chase letter                                   */
/* ------------------------------------------------------------------ */

export interface ChaseLetterFields {
  name: string;
  email: string;
  airline: string;
  flightNumber: string;
  claimDate: string;
  amount: string;
  regime: RegimeId;
  date: Date;
}

const CHASE_ESCALATION: Record<RegimeId, string> = {
  CA: "If I do not hear from you, I will file a complaint with the Canadian Transportation Agency. The APPR required your response within 30 days of my claim.",
  EU: "If I do not hear from you, I will take this claim to the national enforcement body of the country the flight departed from.",
  UK: "If I do not hear from you, I will take this claim to your approved alternative dispute resolution scheme, or to the Civil Aviation Authority's complaint service.",
  US: "If I do not hear from you, I will file a complaint with the US Department of Transportation, to which airlines must respond.",
};

export function buildChaseLetter(f: ChaseLetterFields): string {
  const flight = v(f.flightNumber, "[flight number]");
  const body =
    `On ${v(f.claimDate, "[date of your original claim]")} I wrote to you claiming ${v(f.amount, "[amount claimed]")} in connection with flight ${flight}. More than 30 days have passed and I have not received the payment or a written explanation.\n\n` +
    `Please treat this as a final request: pay the amount claimed, or explain in writing why you will not, within 14 days of this letter. ${CHASE_ESCALATION[f.regime]}`;

  return [
    letterHead(
      f.date,
      f.name,
      f.email,
      `${v(f.airline, "[Airline]")} — Customer Relations`,
      `Follow-up: outstanding claim — flight ${flight}`,
    ),
    "",
    body,
    "",
    letterTail(f.name),
  ].join("\n");
}

/* ------------------------------------------------------------------ */
/* Sales-page content                                                  */
/* ------------------------------------------------------------------ */

export const KIT_PARTS: { id: string; title: string; blurb: string }[] = [
  {
    id: "flight",
    title: "Flight claim letter",
    blurb:
      "Answer a few questions and get a finished claim letter — your flight, your amount, the right rules: Canada's APPR, EU261, UK261, or a US DOT refund request where that's the right that applies. The amount and citation come from the same verified tables as the free checker.",
  },
  {
    id: "baggage",
    title: "Baggage claim letter",
    blurb:
      "Damaged, delayed or lost — a Montreal Convention claim letter with the 1,519 SDR cap stated, and your 7-day or 21-day written-notice deadline computed from your dates, with a clear warning if it has already passed.",
  },
  {
    id: "appeal",
    title: "Insurance denial appeal",
    blurb:
      "Your travel insurer said no? A structured appeal letter: the facts, the policy point, the outcome you're asking for, and the escalation to the insurer's ombudsman step if they hold their line.",
  },
  {
    id: "evidence",
    title: "Evidence + escalation pack",
    blurb:
      "The evidence checklist (what to keep, and why each item wins claims), a 30-day follow-up chase letter for when the airline goes quiet, and the escalation route for each regime — CTA in Canada, the national enforcement body in the EU, ADR or the CAA in the UK.",
  },
];
