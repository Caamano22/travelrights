/**
 * Travel data for travelrights.ca.
 *
 * This is the single source of truth for travel facts on the site.
 * Every figure here was verified against an official source in
 * December 2026 (Government of Canada / travel.gc.ca, the Canadian
 * Transportation Agency and the APPR regulations, EUR-Lex, the UK CAA,
 * the US Department of Transportation, and ICAO). Anything that could
 * not be verified against an official source is left out rather than
 * guessed. All content is general information, not legal advice — the
 * pages say so next to every answer.
 */

export const CHECKED = "December 2026";

export const SITE_URL = "https://www.travelrights.ca";

/* ------------------------------------------------------------------ */
/* Official sources                                                    */
/* ------------------------------------------------------------------ */

export const SOURCES = {
  advisories: {
    label: "Government of Canada — Travel advice and advisories",
    url: "https://travel.gc.ca/travelling/advisories",
  },
  emergency: {
    label: "Government of Canada — Emergency assistance outside Canada",
    url: "https://travel.gc.ca/assistance/emergency-assistance",
  },
  lostPassport: {
    label: "Canada.ca — Lost, stolen, inaccessible, damaged or found passports",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/lost-stolen-inaccessible-damaged-found.html",
  },
  passportFees: {
    label: "Canada.ca — Passport fees",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/fees/passport-canada.html",
  },
  urgentFeesAbroad: {
    label: "Canada.ca — Temporary passport and emergency travel document fees (outside Canada)",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/fees/passport-outside-canada-urgent.html",
  },
  appr: {
    label: "Air Passenger Protection Regulations (Canada)",
    url: "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2019-150/section-19.html",
  },
  cta: {
    label: "Canadian Transportation Agency — Air passenger protection",
    url: "https://otc-cta.gc.ca/eng/air-passenger-protection",
  },
  eu261: {
    label: "Regulation (EC) No 261/2004 — EUR-Lex",
    url: "https://eur-lex.europa.eu/eli/reg/2004/261/oj/eng",
  },
  usDot: {
    label: "US Department of Transportation — Automatic refund rule",
    url: "https://www.transportation.gov/briefing-room/what-airline-passengers-need-know-about-dots-automatic-refund-rule",
  },
  montreal: {
    label: "ICAO — Montreal Convention liability limits",
    url: "https://www.icao.int/news/international-air-travel-liability-limits-set-increase-enhancing-customer-compensation-0",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Flight compensation                                                 */
/* ------------------------------------------------------------------ */

export type RegimeId = "CA" | "EU" | "UK" | "US";
export type CarrierSize = "large" | "small";
export type DelayBand = "under3" | "3to6" | "6to9" | "9plus";
export type DistanceBand = "short" | "medium" | "long";

export const DELAY_BANDS: { id: DelayBand; label: string }[] = [
  { id: "under3", label: "Under 3 hours" },
  { id: "3to6", label: "3 to under 6 hours" },
  { id: "6to9", label: "6 to under 9 hours" },
  { id: "9plus", label: "9 hours or more" },
];

export const DISTANCE_BANDS: { id: DistanceBand; label: string; hint: string }[] = [
  {
    id: "short",
    label: "1,500 km or less",
    hint: "Short haul — e.g. Toronto–Montreal, London–Paris",
  },
  {
    id: "medium",
    label: "1,500–3,500 km",
    hint: "Medium haul — e.g. Toronto–Vancouver is just over this band; Toronto–Calgary is in it",
  },
  {
    id: "long",
    label: "More than 3,500 km",
    hint: "Long haul — e.g. Toronto–London, Vancouver–Tokyo",
  },
];

/** Canada APPR, s. 19 — compensation for delay within the carrier's control. */
export const APPR: Record<CarrierSize, Record<DelayBand, number>> = {
  large: { under3: 0, "3to6": 400, "6to9": 700, "9plus": 1000 },
  small: { under3: 0, "3to6": 125, "6to9": 250, "9plus": 500 },
};

/** EU261, Article 7 — by distance, payable at 3+ hours' arrival delay. */
export const EU261: Record<DistanceBand, number> = {
  short: 250,
  medium: 400,
  long: 600,
};

/**
 * UK261 — by distance. On flights over 3,500 km arriving 3–4 hours
 * late, the long-haul amount is reduced to £260.
 */
export const UK261: Record<DistanceBand, number> = {
  short: 220,
  medium: 350,
  long: 520,
};
export const UK261_LONG_REDUCED = 260;

export interface CompensationResult {
  /** Headline amount, formatted with its currency, or null when no set amount applies. */
  amount: string | null;
  /** One-line verdict. */
  headline: string;
  /** Plain-language explanation paragraphs. */
  why: string[];
  /** The claim steps, in order. */
  steps: string[];
  /** Caveats that can change the answer. */
  caveats: string[];
  source: { label: string; url: string };
}

export function apprResult(
  size: CarrierSize,
  band: DelayBand,
): CompensationResult {
  const amount = APPR[size][band];
  const sizeLabel =
    size === "large"
      ? "a large carrier (Air Canada, WestJet, Air Transat, Porter and most other Canadian airlines)"
      : "a small carrier";
  if (amount === 0) {
    return {
      amount: null,
      headline: "No set compensation for a delay under 3 hours",
      why: [
        "Canada's Air Passenger Protection Regulations (APPR) set compensation only when you arrive at your destination 3 hours or more late. Under 3 hours, there is no set amount — whatever the delay cost you is a complaint, not a compensation claim.",
        "You may still be owed care during the wait (food, drink, communication) and a refund if you chose not to travel — those are separate rights from compensation.",
      ],
      steps: [
        "Keep your boarding passes and any delay notices or screenshots.",
        "If the delay caused real out-of-pocket costs, ask the airline in writing to reimburse them — airlines sometimes pay goodwill amounts they don't have to.",
        "If the airline refuses and you think the rules were broken, you can complain to the Canadian Transportation Agency.",
      ],
      caveats: [
        "Compensation applies to delays within the airline's control that are not required for safety. Weather and safety-related delays have different (lower) entitlements.",
      ],
      source: SOURCES.appr,
    };
  }
  return {
    amount: `$${amount}`,
    headline: `$${amount} per passenger`,
    why: [
      `Under the APPR, ${sizeLabel} owes each passenger $${amount} when a flight arrives ${band === "3to6" ? "3 to under 6 hours" : band === "6to9" ? "6 to under 9 hours" : "9 hours or more"} late for reasons within the airline's control that are not required for safety.`,
      "The amount is per passenger, not per booking — a family of four is owed four times this figure. It is compensation for the inconvenience, separate from any refund of your ticket.",
    ],
    steps: [
      "Claim with the airline first — you have 1 year from the flight to make the claim.",
      "The airline must pay you or explain in writing why it won't, within 30 days.",
      "If the airline refuses or doesn't answer, file a complaint with the Canadian Transportation Agency (CTA). Be aware the CTA queue is long — complaints can take well over a year to be reviewed, which is why claiming directly first matters.",
      "Keep everything: booking confirmation, boarding passes, the airline's stated reason for the delay, and receipts.",
    ],
    caveats: [
      "If the airline says the delay was outside its control or required for safety, compensation may not apply — but the airline has to say which, and you can test that explanation at the CTA.",
      "Claim firms will file this for you and keep roughly 35–50% of what you win. Filing yourself costs nothing and you keep 100%.",
    ],
    source: SOURCES.appr,
  };
}

export function euResult(band: DelayBand, distance: DistanceBand): CompensationResult {
  if (band === "under3") {
    return {
      amount: null,
      headline: "No compensation under 3 hours — yet",
      why: [
        "EU261 compensation starts at a 3-hour delay measured when the aircraft doors open at your final destination. Under 3 hours, there is no compensation — but if your delay is still growing, the clock that matters is your actual arrival time, not the scheduled one.",
        "During a long wait you are still owed care: meals and refreshments in reasonable relation to the waiting time, and hotel accommodation if an overnight stay becomes necessary.",
      ],
      steps: [
        "Note the actual time the doors opened at your destination — that is the delay that counts.",
        "Keep boarding passes and screenshots of the departure board or airline app.",
        "If you crossed 3 hours, claim using the amount for your distance band.",
      ],
      caveats: [
        "EU261 covers flights departing the EU/EEA/UK area on any airline, and flights arriving there on an EU/EEA/UK airline.",
      ],
      source: SOURCES.eu261,
    };
  }
  const amount = EU261[distance];
  return {
    amount: `€${amount}`,
    headline: `€${amount} per passenger`,
    why: [
      `EU261 sets compensation by flight distance. A flight of ${distance === "short" ? "1,500 km or less" : distance === "medium" ? "1,500–3,500 km" : "more than 3,500 km"} arriving 3 hours or more late carries €${amount} per passenger.`,
      "The airline cannot reduce this because your ticket was cheap, and it is separate from any refund or rebooking you were offered.",
    ],
    steps: [
      "Claim directly with the airline, in writing, citing Regulation (EC) No 261/2004 and your arrival delay.",
      "Give the airline a reasonable deadline to respond (30 days is customary).",
      "If the airline refuses, escalate to the national enforcement body of the country the flight departed from — or use the airline's approved dispute-resolution scheme where one exists.",
      "Keep your booking, boarding passes and proof of the actual arrival time.",
    ],
    caveats: [
      "No compensation is payable if the delay was caused by extraordinary circumstances (for example severe weather or air-traffic-control strikes) — but the airline must prove it, and technical problems with the aircraft usually do not count.",
      "Claim firms will file this for you and keep roughly 35–50% of what you win. Filing yourself costs nothing and you keep 100%.",
    ],
    source: SOURCES.eu261,
  };
}

export function ukResult(band: DelayBand, distance: DistanceBand): CompensationResult {
  if (band === "under3") {
    return {
      amount: null,
      headline: "No compensation under 3 hours — yet",
      why: [
        "UK261 compensation starts at a 3-hour arrival delay. Under 3 hours there is no set compensation, but you are owed care during a long wait — food, drink and, if needed, a hotel.",
        "Measure the delay when the aircraft doors open at your final destination, not by the departure delay.",
      ],
      steps: [
        "Record the actual arrival (doors-open) time.",
        "Keep your boarding passes and any airline messages about the delay.",
        "If you crossed 3 hours, claim using the amount for your distance band.",
      ],
      caveats: [
        "UK261 covers flights departing the UK on any airline, and flights arriving in the UK on a UK or EU airline.",
      ],
      source: SOURCES.eu261,
    };
  }
  const reduced = distance === "long" && band === "3to6";
  const amount = reduced ? UK261_LONG_REDUCED : UK261[distance];
  return {
    amount: `£${amount}`,
    headline: `£${amount} per passenger`,
    why: [
      reduced
        ? "On flights over 3,500 km, UK261 pays £260 when you arrive 3–4 hours late; the full long-haul amount of £520 applies from 4 hours. Your 3-to-6-hour band straddles that line — if you arrived 4 or more hours late, claim £520."
        : `UK261 sets compensation by flight distance. A flight of ${distance === "short" ? "1,500 km or less" : distance === "medium" ? "1,500–3,500 km" : "more than 3,500 km"} arriving 3 hours or more late carries £${amount} per passenger.`,
      "The amount is fixed by the regulation — it does not depend on what your ticket cost.",
    ],
    steps: [
      "Claim directly with the airline in writing, citing UK261 (the UK version of Regulation (EC) No 261/2004).",
      "If the airline refuses, you can escalate to the airline's approved alternative dispute resolution (ADR) scheme, or to the UK Civil Aviation Authority's complaint service.",
      "Keep your booking, boarding passes and proof of the actual arrival time.",
    ],
    caveats: [
      "No compensation is payable for extraordinary circumstances (for example severe weather), but the airline must show that is what happened. Ordinary technical faults usually do not count.",
      "Claim firms will file this for you and keep roughly 35–50% of what you win. Filing yourself costs nothing and you keep 100%.",
    ],
    source: SOURCES.eu261,
  };
}

export function usResult(): CompensationResult {
  return {
    amount: null,
    headline: "No delay compensation in the US — but refunds are automatic",
    why: [
      "The United States has no rule requiring airlines to compensate you for a delay, however long it is. What US rules do guarantee is a refund: if your flight is cancelled, or significantly changed, and you choose not to travel, the airline must refund you automatically — no request, voucher or credit should be substituted unless you agree to it.",
      "A 'significant change' includes a departure or arrival moved by 3 hours or more on a domestic flight, or 6 hours or more on an international flight, as well as changes of airport, added connections, or a downgrade in cabin.",
    ],
    steps: [
      "If your flight was cancelled or significantly changed and you didn't travel, check the original payment method — refunds go back to it within 7 business days for credit cards (20 days for other payment methods).",
      "If you were offered a voucher instead and didn't accept it, write to the airline and ask for the cash refund the rule requires.",
      "If a checked-bag fee was charged and your bag was delayed 12 hours or more (domestic) or 15–30 hours or more (international), claim that fee back too.",
      "Still stuck? File a complaint with the US Department of Transportation — airlines must respond to DOT complaints.",
    ],
    caveats: [
      "If you accepted the rebooked flight and travelled, the refund right for that ticket is gone — the protection applies when you choose not to travel.",
      "Many US airlines voluntarily offer meal or hotel vouchers for long delays within their control. It is policy, not law — ask at the desk.",
    ],
    source: SOURCES.usDot,
  };
}

/* ------------------------------------------------------------------ */
/* Baggage — Montreal Convention                                       */
/* ------------------------------------------------------------------ */

export const BAGGAGE = {
  /** Liability cap per passenger, in Special Drawing Rights. */
  capSDR: 1519,
  /** Written notice deadline for damaged baggage, days after receipt. */
  damageNoticeDays: 7,
  /** Written notice deadline for delayed baggage, days after it is made available. */
  delayNoticeDays: 21,
  /** A bag can be treated as lost after this many days of delay. */
  lostAfterDays: 21,
  /** Time limit to bring an action, in years. */
  actionYears: 2,
  source: SOURCES.montreal,
};

/* ------------------------------------------------------------------ */
/* Canadian passports                                                  */
/* ------------------------------------------------------------------ */

export const PASSPORT_FEES = {
  /** Applying in Canada. */
  inCanada: {
    adult10: 163.5,
    adult5: 122.5,
    child: 58.5,
    urgentPickup: 125.75,
    expressPickup: 50,
    standardPickup: 20,
  },
  /** Applying from outside Canada. */
  outsideCanada: {
    adult10: 266.25,
    lostStolenExtra: 45,
    temporary: 125.75,
    adult10WithTemporary: 392,
    adult5WithTemporary: 320,
    childWithTemporary: 228.25,
    emergencyTravelDocumentAdult: 75,
    emergencyTravelDocumentChild: 30,
  },
  source: SOURCES.passportFees,
  urgentSource: SOURCES.urgentFeesAbroad,
};

export const PASSPORT_STANDARDS = {
  inPersonOffice: "10 business days",
  mailOrOnline: "20 business days",
  urgent: "By the end of the next business day",
  express: "2 to 9 business days",
};

export function formatCAD(n: number): string {
  return `$${n.toFixed(2)}`;
}

/* ------------------------------------------------------------------ */
/* Emergency contacts — Canadians abroad                               */
/* ------------------------------------------------------------------ */

export const EMERGENCY = {
  centre: "Emergency Watch and Response Centre, Ottawa (Global Affairs Canada)",
  phone: "+1 613 996 8885",
  phoneNote: "Call collect where available — answered 24/7.",
  email: "sos@international.gc.ca",
  sms: "+1 613 686 3658",
  whatsapp: "+1 613 909 8881",
  signal: "+1 613 909 8087",
  fromCanada: "1-800-387-3124",
  passportReportCanadaUS: "1-800-567-6868",
  source: SOURCES.emergency,
};

/* ------------------------------------------------------------------ */
/* Country snapshots                                                   */
/* ------------------------------------------------------------------ */

export type AdvisoryLevel = 1 | 2 | 3 | 4;

export const ADVISORY_LABELS: Record<AdvisoryLevel, string> = {
  1: "Take normal security precautions",
  2: "Exercise a high degree of caution",
  3: "Avoid non-essential travel",
  4: "Avoid all travel",
};

export interface Country {
  slug: string;
  name: string;
  region: string;
  advisoryLevel: AdvisoryLevel;
  /** True when travel.gc.ca attaches regional advisories to the country. */
  regionalAdvisories?: boolean;
  /** The official page's own "Last updated" date, when recorded. */
  officialUpdated?: string;
  /** One or two sentences on what drives the advisory level. */
  advisoryNote: string;
  /** Entry facts for Canadian passport holders, verified on travel.gc.ca. */
  entry: string[];
  /** Health and vaccination notes — recommendations, never personal medical advice. */
  health: string[];
  /** The insurance angle specific to this destination. */
  insurance: string;
  officialUrl: string;
}

export const COUNTRIES: Country[] = [
  {
    slug: "united-states",
    name: "United States",
    region: "North America",
    advisoryLevel: 1,
    advisoryNote:
      "Canada's lowest advisory level. The border itself is the main friction point: officers decide admission and length of stay case by case, and stays over 30 days carry a US registration requirement.",
    entry: [
      "By air, present a passport valid for the duration of your stay (or a valid NEXUS card at designated airports).",
      "By land or water, travellers 16 and over need a passport or a Trusted Traveller Program card (such as NEXUS); children 15 and under can present a birth certificate or citizenship certificate instead.",
      "Canadian visitors can usually stay up to 6 months without a visa — declare your intended length of stay on entry.",
      "Visiting for more than 30 days? US rules require foreign nationals to be registered for longer stays. Check your I-94 record to confirm how you were admitted.",
    ],
    health: [
      "Keep routine vaccinations up to date. No vaccinations are required for entry, and hepatitis A vaccination is not generally recommended for the US.",
      "The health risk that matters most in the US is financial, not medical — see the insurance note.",
    ],
    insurance:
      "This is the destination where travel medical insurance matters most. US hospital care is among the most expensive in the world and your provincial health plan covers only a small fraction of it. Even a short cross-border trip is worth covering.",
    officialUrl: "https://travel.gc.ca/destinations/united-states",
  },
  {
    slug: "mexico",
    name: "Mexico",
    region: "North America",
    advisoryLevel: 2,
    regionalAdvisories: true,
    advisoryNote:
      "Exercise a high degree of caution, with stronger regional advisories for specific states — for example, Canada says avoid non-essential travel to Nuevo León, though the whole Monterrey Metropolitan Area is excluded from that warning. The resort corridors most Canadians visit are not the whole country — check the regional detail for where you are actually going.",
    entry: [
      "No tourist visa is required for stays of up to 180 days.",
      "Entering by air, you complete the Multiple Digital Migratory Form (FMMD) online on arrival and get a passport stamp or e-gate receipt showing how many days you may stay. Download and keep the FMMD with you — it is your proof of legal status, and replacing it costs money and time.",
      "Entering by land, complete the paper Multiple Immigration Form (FMM) and keep it for the whole trip.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis A vaccination is recommended for most travellers to Mexico, and routine vaccinations should be up to date.",
      "Dengue is present and there is no dengue vaccine available in Canada — mosquito-bite prevention is the protection.",
      "See a travel health clinic about 6 weeks before you go, especially if you are travelling beyond the resort areas.",
    ],
    insurance:
      "Recommended. Private medical care in resort areas is good but billed at international prices, and air evacuation to Canada is expensive. Check that your policy doesn't exclude the specific region you're visiting.",
    officialUrl: "https://travel.gc.ca/destinations/mexico",
  },
  {
    slug: "dominican-republic",
    name: "Dominican Republic",
    region: "Caribbean",
    advisoryLevel: 2,
    advisoryNote:
      "Exercise a high degree of caution due to crime. Most Canadian visits are resort stays in Punta Cana and Puerto Plata; the advisory is aimed at travel beyond the resort gate as much as inside it.",
    entry: [
      "No tourist visa is required for stays of up to 30 days.",
      "You must complete the free electronic E-ticket form to enter and to exit, before boarding your flight. Use the official portal — copycat sites charge for a form that costs nothing.",
      "Arriving by air, the tourist card is included in your airline ticket.",
      "Passport timing trap: until December 31, 2026, Canadian tourists can enter with a passport valid for the length of the stay. The standard rule — 6 months' validity after arrival — applies otherwise. Check before a 2027 trip.",
      "You may be asked to show a return or onward ticket, the address where you're staying, and proof of funds.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis A vaccination is recommended for most travellers, and routine vaccinations should be up to date.",
      "Dengue is widespread and there is no dengue vaccine available in Canada — bite prevention matters, day and night.",
    ],
    insurance:
      "Recommended. Resort-area private clinics will ask how you're paying before non-emergency treatment. Make sure your policy covers medical evacuation — serious cases are flown out.",
    officialUrl: "https://travel.gc.ca/destinations/dominican-republic",
  },
  {
    slug: "cuba",
    name: "Cuba",
    region: "Caribbean",
    advisoryLevel: 4,
    advisoryNote:
      "Canada advises avoiding all travel to Cuba due to recent military strikes in Cuba and the possibility of further strikes. If you are in Cuba, continue to shelter in place.",
    entry: [
      "Cuba replaced the old tourist card with an electronic visa (eVisa). On direct flights from Canada it was typically bundled with the ticket; travelling via a third country, you must apply for the eVisa yourself before departure.",
      "Every traveller must complete the D'Viajeros digital entry form within 7 days before arrival and present the QR code on entry.",
      "Proof of health insurance with medical coverage valid in Cuba is mandatory for entry — you can be asked for it at the border.",
      "Your passport must be valid for the duration of your stay.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis A vaccination is recommended for most travellers, and routine vaccinations should be up to date.",
      "The mandatory item for Cuba is not a vaccine — it's the insurance proof listed above.",
    ],
    insurance:
      "Not optional: proof of medical coverage valid in Cuba is an entry requirement. Confirm your policy actually covers Cuba (policies issued by US companies may not be accepted) and carry printed proof. At a Level 4 advisory, check whether your policy excludes travel against government advice, and do not assume a new trip to Cuba will be covered.",
    officialUrl: "https://travel.gc.ca/destinations/cuba",
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    region: "Europe",
    advisoryLevel: 2,
    advisoryNote:
      "Exercise a high degree of caution, mainly for the terrorism threat in large cities. For most Canadian visitors the practical issue is paperwork, not safety: the ETA requirement is now strictly enforced.",
    entry: [
      "Most Canadians must hold a UK Electronic Travel Authorisation (ETA) before travelling — it costs £20 per person, and airlines have refused boarding without one since February 2026. Apply on the official UK ETA app or GOV.UK site before you book, and beware overpriced copycat sites charging more than £20.",
      "The ETA is valid for 2 years (or until your passport expires, if sooner) and you must travel on the same passport you applied with.",
      "No visa is needed for visits of up to 6 months. An ETA does not guarantee entry — the border officer decides.",
      "Dual British or Irish citizens are exempt and should travel on their British or Irish passport.",
    ],
    health: [
      "Keep routine vaccinations up to date. No vaccinations are required for entry, and hepatitis A vaccination is not generally recommended for the UK.",
    ],
    insurance:
      "Recommended. Your provincial plan covers only a small amount of care abroad, and visitors can be charged for hospital treatment. A basic travel medical policy is cheap for the UK — this is a low-cost, high-certainty purchase.",
    officialUrl: "https://travel.gc.ca/destinations/united-kingdom",
  },
  {
    slug: "france",
    name: "France",
    region: "Europe",
    advisoryLevel: 2,
    advisoryNote:
      "Exercise a high degree of caution, mainly for the terrorism threat. France is in the Schengen area, so the rule that matters for longer trips is the shared 90-day clock, not France alone.",
    entry: [
      "No visa is required for short stays. Canadians can spend up to 90 days in any 180-day period across the whole Schengen area (29 countries) — days in Spain, Italy and other Schengen countries all count on the same clock.",
      "The EU is rolling out new entry/exit registration for non-EU visitors, and a separate ETIAS travel authorisation is planned. Check the official destination page shortly before you travel — this is changing.",
      "Your passport should be valid for your stay; airlines may apply stricter rules than the border does.",
    ],
    health: [
      "Keep routine vaccinations up to date. No vaccinations are required for entry, and hepatitis A vaccination is not generally recommended for France.",
    ],
    insurance:
      "Recommended. France has excellent hospitals, but as a visitor you can be billed, and your provincial plan reimburses only a small amount. Medical evacuation and repatriation coverage is the part worth having.",
    officialUrl: "https://travel.gc.ca/destinations/france",
  },
  {
    slug: "italy",
    name: "Italy",
    region: "Europe",
    advisoryLevel: 2,
    advisoryNote:
      "Exercise a high degree of caution, mainly for the terrorism threat. Like France and Spain, Italy shares the Schengen 90-day clock — a long European trip is one budget of days, not one per country.",
    entry: [
      "No visa is required for short stays. Canadians can spend up to 90 days in any 180-day period across the whole Schengen area — days in other Schengen countries count toward the same total.",
      "The EU is rolling out new entry/exit registration for non-EU visitors, and a separate ETIAS travel authorisation is planned. Check the official destination page shortly before you travel — this is changing.",
      "Your passport should be valid for your stay; airlines may apply stricter rules than the border does.",
    ],
    health: [
      "Keep routine vaccinations up to date. No vaccinations are required for entry, and hepatitis A vaccination is not generally recommended for Italy.",
    ],
    insurance:
      "Recommended. Public hospitals will treat emergencies, but visitors can face bills, and private care and medical repatriation are expensive without a policy. Your provincial plan covers only a small fraction abroad.",
    officialUrl: "https://travel.gc.ca/destinations/italy",
  },
  {
    slug: "spain",
    name: "Spain",
    region: "Europe",
    advisoryLevel: 2,
    advisoryNote:
      "Exercise a high degree of caution, mainly for the terrorism threat, with petty crime a persistent issue in tourist areas. Spain shares the Schengen 90-day clock with France, Italy and 26 other countries.",
    entry: [
      "No visa is required for short stays. Canadians can spend up to 90 days in any 180-day period across the whole Schengen area — days in other Schengen countries count toward the same total.",
      "The EU is rolling out new entry/exit registration for non-EU visitors, and a separate ETIAS travel authorisation is planned. Check the official destination page shortly before you travel — this is changing.",
      "Your passport should be valid for your stay; airlines may apply stricter rules than the border does.",
    ],
    health: [
      "Keep routine vaccinations up to date. No vaccinations are required for entry, and hepatitis A vaccination is not generally recommended for Spain.",
    ],
    insurance:
      "Recommended. Emergency care is strong, but visitors can be billed and medical repatriation to Canada is the expensive scenario. A policy that includes evacuation is the point of buying one here.",
    officialUrl: "https://travel.gc.ca/destinations/spain",
  },
  {
    slug: "jamaica",
    name: "Jamaica",
    region: "Caribbean",
    advisoryLevel: 2,
    advisoryNote:
      "Exercise a high degree of caution due to violent crime, including in some tourist areas. States of emergency are declared periodically in specific parishes — check which areas they cover before you go.",
    entry: [
      "No visa is required. The length of stay is set by the immigration officer when you arrive, up to 90 days.",
      "Complete Jamaica's online immigration and customs (C5) form before departure or on arrival, as directed by your airline.",
      "You may be asked for a return or onward ticket and the address where you're staying.",
    ],
    health: [
      "No vaccinations are required for entry when arriving from Canada. Hepatitis A vaccination is recommended for most travellers, and routine vaccinations should be up to date.",
      "Day-biting mosquitoes spread dengue, Zika and chikungunya. There is no dengue vaccine available in Canada — repellent and covering up are the protection.",
    ],
    insurance:
      "Recommended. Serious medical cases may need evacuation to the US or Canada, which is very expensive uninsured. Confirm your policy includes air evacuation.",
    officialUrl: "https://travel.gc.ca/destinations/jamaica",
  },
  {
    slug: "japan",
    name: "Japan",
    region: "Asia",
    advisoryLevel: 1,
    advisoryNote:
      "Canada's lowest advisory level. Japan's traps are administrative, not safety-related: strict medication rules and a hard 90-day limit that is a criminal matter if overstayed.",
    entry: [
      "No visa is required for tourist stays of up to 90 days. Your passport must be valid for the duration of your stay.",
      "Immigration officials may ask for a return or onward ticket, confirmed accommodation and proof of sufficient funds.",
      "Do not overstay: exceeding the 90-day visa-free limit is a criminal offence in Japan.",
      "Medication warning: some medicines that are ordinary in Canada — including pseudoephedrine (in many cold remedies), codeine and Adderall — are banned in Japan. Check your prescriptions against the official guidance before you pack them.",
    ],
    health: [
      "Keep routine vaccinations up to date. No vaccinations are required for entry, and hepatitis A vaccination is not generally recommended for Japan.",
    ],
    insurance:
      "Recommended. Japanese medical care is excellent but visitors pay the full cost, and language barriers make a policy with a 24/7 assistance line genuinely useful. Your provincial plan covers only a small amount abroad.",
    officialUrl: "https://travel.gc.ca/destinations/japan",
  },
  {
    slug: "chile",
    name: "Chile",
    region: "South America",
    advisoryLevel: 2,
    officialUpdated: "October 19, 2026",
    advisoryNote:
      "Exercise a high degree of caution due to ongoing demonstrations, civil unrest and crime. Petty crime is the everyday risk in the big cities; in the southern Araucanía and Biobío regions, politically motivated violence and a rolling state of emergency call for extra caution.",
    entry: [
      "No tourist visa is required. On arrival you receive a tourist card valid for up to 90 days — keep it safe, as you must present it when you leave. An extension of up to 90 more days can be requested online before it expires, for a fee.",
      "Your passport must be valid for the duration of your stay.",
      "You may be asked to show proof of sufficient funds — visitors are expected to have at least US$46 per day available.",
      "Heading to Easter Island (Rapa Nui)? Stays are limited to 30 consecutive days, and you need a round-trip ticket, a reservation at authorised accommodation and the completed Rapa Nui Entry Form.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis A and hepatitis B vaccination is recommended for all travellers, and routine vaccinations should be up to date.",
      "Dengue is a risk in parts of Chile and there is no dengue vaccine available in Canada — mosquito-bite prevention is the protection.",
    ],
    insurance:
      "Recommended. Private clinics in Santiago are good but you pay as you go, and your provincial plan covers only a small fraction abroad. If your trip includes remote areas — Easter Island above all — make sure the policy includes medical evacuation.",
    officialUrl: "https://travel.gc.ca/destinations/chile",
  },
  {
    slug: "thailand",
    name: "Thailand",
    region: "Asia",
    advisoryLevel: 2,
    regionalAdvisories: true,
    officialUpdated: "December 9, 2026",
    advisoryNote:
      "Exercise a high degree of caution due to ongoing political tensions and sporadic demonstrations in Bangkok and elsewhere in the country. Two areas carry Canada's strongest warning: avoid all travel within 20 km of the Thailand-Cambodia border — the Trat Islands, including Koh Chang, are excluded from that warning — and to the southern provinces of Narathiwat, Pattani, Yala and southern Songkhla.",
    entry: [
      "No tourist visa is required for stays of up to 30 days — you receive a 30-day visa exemption on arrival, extendable at an immigration office for up to 30 more days at the officer's discretion.",
      "Your passport must be valid at least 6 months on entry.",
      "All travellers must complete Thailand's Digital Arrival Card online before arriving — it applies at every point of entry, by air, land or sea.",
      "Make sure you get an entry stamp; the date on it sets how long you may stay. You may be asked for a return or onward ticket and proof of sufficient funds.",
    ],
    health: [
      "No vaccinations are required for entry when arriving from Canada — yellow fever proof is required only if you are coming from, or have transited through, a country where yellow fever occurs. Hepatitis A and hepatitis B vaccination is recommended for all travellers.",
      "Dengue is a risk and there is no dengue vaccine available in Canada. Malaria is a risk in certain areas and seasons — a travel clinic can advise whether antimalarials fit your itinerary.",
      "Rabies is present, carried by dogs and other animals — be careful around street dogs and monkeys.",
    ],
    insurance:
      "Recommended — and check the map in the fine print. Private hospitals in Bangkok and the resort areas are excellent but bill at international prices, and most policies exclude the 'avoid all travel' regions outright. Medical evacuation coverage is the clause that matters if you're island-hopping.",
    officialUrl: "https://travel.gc.ca/destinations/thailand",
  },
  {
    slug: "greece",
    name: "Greece",
    region: "Europe",
    advisoryLevel: 1,
    officialUpdated: "October 5, 2026",
    advisoryNote:
      "Canada's lowest advisory level, with no specific threat attached. The realistic risks are the ordinary European ones: pickpockets around Athens' tourist sites and metro, and frequent strikes and demonstrations that can disrupt transport.",
    entry: [
      "No visa is required for short stays. Greece is in the Schengen area: Canadians can spend up to 90 days in any 180-day period across the whole Schengen area — days in other Schengen countries count on the same clock.",
      "Your passport must be valid for at least 3 months beyond the date you expect to leave the Schengen area.",
      "The EU's ETIAS travel authorisation is coming, but applications are not yet open — apply only through the official EU website once it launches, and beware copycat sites. The new Entry/Exit System records your entry automatically; there is nothing to do before you travel.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis B vaccination is recommended for all travellers, and routine vaccinations should be up to date.",
      "Malaria transmission is limited and the risk to travellers is very low — antimalarials are not recommended for most visitors.",
    ],
    insurance:
      "Recommended. Emergency care will treat you, but visitors can be billed and your provincial plan reimburses only a small amount. Island trips make the evacuation clause worth having — serious cases are moved to Athens or home.",
    officialUrl: "https://travel.gc.ca/destinations/greece",
  },
  {
    slug: "portugal",
    name: "Portugal",
    region: "Europe",
    advisoryLevel: 1,
    officialUpdated: "August 11, 2026",
    advisoryNote:
      "Canada's lowest advisory level. Portugal's risks are the everyday ones: pickpocketing in Lisbon and Porto's tourist areas and trams, vehicle break-ins targeting rental cars, and powerful Atlantic currents at the beaches.",
    entry: [
      "No visa is required for short stays. Portugal is in the Schengen area: Canadians can spend up to 90 days in any 180-day period across the whole Schengen area — days in other Schengen countries count on the same clock.",
      "Your passport must be valid for at least 3 months beyond the date you expect to leave the Schengen area.",
      "The EU's ETIAS travel authorisation is coming, but applications are not yet open — apply only through the official EU website once it launches. Officials may ask for a return or onward ticket and proof of sufficient funds.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis B vaccination is recommended for all travellers, and routine vaccinations should be up to date.",
    ],
    insurance:
      "Recommended. Public hospitals handle emergencies, but visitors can face bills and your provincial plan covers only a small fraction abroad. A basic policy is inexpensive for Portugal — the part that matters is medical evacuation and repatriation.",
    officialUrl: "https://travel.gc.ca/destinations/portugal",
  },
  {
    slug: "costa-rica",
    name: "Costa Rica",
    region: "Central America",
    advisoryLevel: 2,
    officialUpdated: "November 16, 2026",
    advisoryNote:
      "Exercise a high degree of caution due to crime. Petty theft — passport theft especially — is extremely common, and violent crime, while mostly gang- and drug-related, is most frequent in Alajuela, Limón, Puntarenas and San José provinces.",
    entry: [
      "No tourist visa is required for stays of up to 180 days, but the immigration officer decides your actual length of stay on entry — check what your entry stamp says.",
      "Your passport must be valid for the duration of your stay.",
      "You must obtain an entry stamp, and officials will ask to see a return or onward ticket and proof of sufficient funds.",
    ],
    health: [
      "No vaccinations are required for entry when arriving from Canada — yellow fever proof is required only if you are coming from a country where yellow fever occurs. Hepatitis A and hepatitis B vaccination is recommended for all travellers.",
      "Dengue is a risk and there is no dengue vaccine available in Canada. Malaria is a risk in certain areas and seasons — a travel clinic can advise whether antimalarials fit your itinerary.",
    ],
    insurance:
      "Recommended. Private care around San José is good and priced for visitors; outside the capital, serious cases may need evacuation. Confirm your policy covers the adventure activities Costa Rica is known for — many exclude them by default.",
    officialUrl: "https://travel.gc.ca/destinations/costa-rica",
  },
  {
    slug: "peru",
    name: "Peru",
    region: "South America",
    advisoryLevel: 2,
    regionalAdvisories: true,
    officialUpdated: "November 6, 2026",
    advisoryNote:
      "Exercise a high degree of caution due to high levels of crime, as well as social conflicts and strikes that may occur across the country. Several areas are rated higher still: Canada says avoid all travel to the VRAEM region, and avoid non-essential travel in the Upper Huallaga valley and within 20 km of the Colombia and Ecuador borders.",
    entry: [
      "No tourist visa is required for a stay of less than 90 days per 365-day period.",
      "Your passport must be valid for at least 6 months after the date of your arrival in Peru.",
      "Enter only at official checkpoints and register your entry — if you enter by land, make sure you get an entry stamp (international airports keep digital records instead). Officials may ask for a return or onward ticket, proof of accommodation and proof of funds.",
      "Overstaying is a criminal offence, with a fine charged per day and payable when you leave.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis A and hepatitis B vaccination is recommended for all travellers, and yellow fever vaccination is recommended depending on your itinerary — there is a risk of yellow fever in Peru.",
      "Malaria and dengue are risks in certain areas — bite prevention matters, and a travel clinic can advise on antimalarials.",
      "Altitude is a real risk: Cusco, Puno, Lake Titicaca and the Colca Canyon are all at 2,500 m or more, and altitude illness can be life-threatening. Build in time to acclimatize.",
    ],
    insurance:
      "Recommended. The combination that matters here is altitude and distance — illness at altitude in the Andes can mean an evacuation, and strikes or roadblocks can strand you far from a major hospital. If you're trekking, check the policy covers high-altitude activity.",
    officialUrl: "https://travel.gc.ca/destinations/peru",
  },
  {
    slug: "australia",
    name: "Australia",
    region: "Oceania",
    advisoryLevel: 1,
    officialUpdated: "October 14, 2026",
    advisoryNote:
      "Canada's lowest advisory level. Australia's risks are mostly natural — dangerous surf and riptides, sharks, crocodiles and jellyfish in certain areas, bushfires in the October–April season — plus petty crime in the larger cities.",
    entry: [
      "No tourist visa is required for stays of up to 90 days — but you must hold an Electronic Travel Authority (ETA) before you travel, and travel on the same passport you applied with.",
      "Your passport must be valid on the day you enter the country.",
    ],
    health: [
      "No vaccinations are required for entry when arriving from Canada — yellow fever proof is required only if you are coming from, or have transited through, a country where yellow fever occurs. Hepatitis B vaccination is recommended for all travellers.",
      "Dengue is a risk in parts of Australia. Health care is excellent and available throughout the country — but payment is expected at the time of service.",
    ],
    insurance:
      "Recommended. Australian health care is excellent, but as a visitor you pay at the time of service and your provincial plan covers only a small amount. Distances are the other factor — a medical evacuation from the outback is a very expensive flight.",
    officialUrl: "https://travel.gc.ca/destinations/australia",
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    region: "Oceania",
    advisoryLevel: 1,
    officialUpdated: "October 15, 2026",
    advisoryNote:
      "Canada's lowest advisory level. The practical risks are petty theft from cars and hotel rooms at tourist spots, dangerous surf and riptides, and fast-changing weather on the trails.",
    entry: [
      "No tourist visa is required for stays of up to 90 days — but you must get an NZeTA (New Zealand Electronic Travel Authority) online before you arrive, even if you are only transiting. It is valid for up to 2 years and allows multiple entries.",
      "You will pay the International Visitor Conservation and Tourism Levy when you request the NZeTA, and you must complete the New Zealand Traveller Declaration (NZTD) before arrival.",
      "Your passport must be valid for at least 3 months beyond the date you expect to leave. Carry an onward or return ticket and proof of sufficient funds.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis B vaccination is recommended for all travellers, and routine vaccinations should be up to date.",
      "Health care is good and available throughout the country.",
    ],
    insurance:
      "Recommended. Care is good, but visitors are billed and your provincial plan covers only a small fraction. If you are hiking or doing adventure activities, confirm the policy covers them and includes evacuation from remote areas.",
    officialUrl: "https://travel.gc.ca/destinations/new-zealand",
  },
  {
    slug: "germany",
    name: "Germany",
    region: "Europe",
    advisoryLevel: 2,
    officialUpdated: "August 11, 2026",
    advisoryNote:
      "Exercise a high degree of caution due to the threat of terrorism — the rating Canada gives most of Western Europe. Day to day, pickpocketing at transport hubs, tourist sites and Christmas markets is the likelier problem.",
    entry: [
      "No visa is required for short stays. Germany is in the Schengen area: Canadians can spend up to 90 days in any 180-day period across the whole Schengen area — days in other Schengen countries count on the same clock.",
      "Your passport must be valid for at least 3 months beyond the date you expect to leave the Schengen area.",
      "The EU's ETIAS travel authorisation is coming, but applications are not yet open — apply only through the official EU website once it launches. The Entry/Exit System records your entry automatically; there is nothing to do before you travel. Officials may ask for a return or onward ticket and proof of funds.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis B vaccination is recommended for all travellers, and routine vaccinations should be up to date.",
      "Tick-borne encephalitis is a risk in some forested areas, mainly April to November — the vaccine is not available in Canada, though it may be available in Germany.",
    ],
    insurance:
      "Recommended. German hospitals are excellent, but visitors can be billed and your provincial plan reimburses only a small amount. A basic travel medical policy is inexpensive for a city trip.",
    officialUrl: "https://travel.gc.ca/destinations/germany",
  },
  {
    slug: "ireland",
    name: "Ireland",
    region: "Europe",
    advisoryLevel: 1,
    officialUpdated: "November 17, 2026",
    advisoryNote:
      "Canada's lowest advisory level. Ireland is in the EU but not in the Schengen area, so it runs on its own 90-day clock. The everyday risks are petty crime in tourist areas and car break-ins, especially around Dublin.",
    entry: [
      "No tourist visa is required for stays of up to 90 days. Ireland is not part of the Schengen area, so days in Ireland do not count against a Schengen trip — and vice versa.",
      "Your passport must be valid for the expected duration of your stay.",
      "Officials may ask for a return or onward ticket and proof of sufficient funds, and entry can be refused if you cannot show them.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis B vaccination is recommended for all travellers, and routine vaccinations should be up to date.",
    ],
    insurance:
      "Recommended. You will be treated in an emergency, but visitors can be charged and your provincial plan covers only a small amount abroad. For a low-risk destination like Ireland, a basic policy is inexpensive.",
    officialUrl: "https://travel.gc.ca/destinations/ireland",
  },
  {
    slug: "netherlands",
    name: "Netherlands",
    region: "Europe",
    advisoryLevel: 2,
    officialUpdated: "August 11, 2026",
    advisoryNote:
      "Exercise a high degree of caution due to the threat of terrorism — the Dutch threat level itself stands at 4 ('substantial') on a scale of 5. In Amsterdam, the likelier problems are pickpockets, a fake plain-clothes police robbery scam, and spiked drinks.",
    entry: [
      "No visa is required for short stays. The Netherlands is in the Schengen area: Canadians can spend up to 90 days in any 180-day period across the whole Schengen area — days in other Schengen countries count on the same clock.",
      "Your passport must be valid for at least 3 months beyond the date you expect to leave the Schengen area.",
      "The EU's ETIAS travel authorisation is coming, but applications are not yet open — apply only through the official EU website once it launches. The Entry/Exit System records your entry automatically; there is nothing to do before you travel. Officials may ask for a return or onward ticket and proof of funds.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis B vaccination is recommended for all travellers, and routine vaccinations should be up to date.",
      "Tick-borne encephalitis is a risk in some areas, mainly April to November — the vaccine is not available in Canada, though it may be available in the Netherlands.",
    ],
    insurance:
      "Recommended. Dutch health care is excellent, but visitors pay for treatment and your provincial plan covers only a small fraction abroad. A basic policy covers the realistic risks on a city trip.",
    officialUrl: "https://travel.gc.ca/destinations/netherlands",
  },
  {
    slug: "iceland",
    name: "Iceland",
    region: "Europe",
    advisoryLevel: 1,
    officialUpdated: "August 11, 2026",
    advisoryNote:
      "Canada's lowest advisory level. Iceland's hazards are natural: volcanic eruptions on the Reykjanes Peninsula, near Grindavík and the Blue Lagoon, can recur at any time without warning, and 'sneaker waves' at the southern black-sand beaches have killed visitors.",
    entry: [
      "No visa is required for short stays. Iceland is in the Schengen area: Canadians can spend up to 90 days in any 180-day period across the whole Schengen area — days in other Schengen countries count on the same clock.",
      "Your passport must be valid for at least 3 months beyond the date you expect to leave the Schengen area.",
      "The EU's ETIAS travel authorisation is coming, but applications are not yet open — apply only through the official EU website once it launches. The Entry/Exit System records your entry automatically; there is nothing to do before you travel.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis B vaccination is recommended for all travellers, and routine vaccinations should be up to date.",
    ],
    insurance:
      "Recommended. Care is good but expensive for visitors, and your provincial plan covers only a small amount. If you are touring the highlands or glaciers, evacuation coverage is the clause that matters — distances are long and weather closes roads.",
    officialUrl: "https://travel.gc.ca/destinations/iceland",
  },
  {
    slug: "vietnam",
    name: "Vietnam",
    region: "Asia",
    advisoryLevel: 1,
    officialUpdated: "October 19, 2026",
    advisoryNote:
      "Canada's lowest advisory level. The risks that stand out are road safety — fatal accidents involving motorcycles are frequent, and the official advice is to avoid riding one — and petty crime, including motorbike bag-snatching in the larger cities. Landmines and unexploded ordnance remain a hazard in Quảng Trị province and along the Laos border.",
    entry: [
      "A visa is required. Most Canadians apply online for an e-visa — single or multiple entry, valid for up to 90 days. You can enter only through the port of entry named in your approval notice, and your application details must match your passport exactly; errors can mean denied boarding or refused entry.",
      "For visits longer than 90 days, get a visa from the nearest Vietnamese embassy before departure.",
      "Your passport must be valid at least 6 months beyond the date you expect to leave Vietnam.",
      "Entering at Ho Chi Minh City's Tan Son Nhat Airport? Vietnam encourages a Digital Pre-arrival Form within 3 days of arrival — not mandatory for now, but the official page warns that could change on short notice.",
      "Your presence must be reported to local authorities on arrival — hotels normally file the declaration for you. Ask for your passport back once check-in is complete.",
    ],
    health: [
      "No vaccinations are required for entry. Hepatitis A and hepatitis B vaccination is recommended for all travellers, and routine vaccinations should be up to date.",
      "Malaria is a risk in certain areas and seasons — a travel clinic can advise whether antimalarials fit your itinerary. Rabies is present, carried by dogs and other animals.",
    ],
    insurance:
      "Recommended. A medical evacuation from Vietnam is very expensive, and given the road risk — the single biggest danger on the official page — a policy with strong evacuation coverage is the point of buying one here.",
    officialUrl: "https://travel.gc.ca/destinations/vietnam",
  },
  {
    slug: "philippines",
    name: "Philippines",
    region: "Asia",
    advisoryLevel: 2,
    regionalAdvisories: true,
    officialUpdated: "October 15, 2026",
    advisoryNote:
      "Exercise a high degree of caution due to crime, terrorism and kidnapping. Mindanao is where the rating hardens: Canada says avoid all travel to western Mindanao, and avoid non-essential travel to central and eastern Mindanao.",
    entry: [
      "No tourist visa is required for stays of up to 30 days. Any extension must be authorised before your 30 days run out.",
      "Your passport must be valid at least 6 months beyond the date you expect to leave the Philippines.",
      "All travellers must register their entry and exit in the Philippines eTravel System within 72 hours before travel.",
      "Officials may ask to see a return or onward ticket.",
    ],
    health: [
      "No vaccinations are required for entry when arriving from Canada — yellow fever proof is required only if you are coming from, or have transited through, a country where yellow fever occurs. Hepatitis A and hepatitis B vaccination is recommended for all travellers.",
      "Dengue is a risk and there is no dengue vaccine available in Canada. Malaria is a risk in certain areas — a travel clinic can advise on antimalarials. Rabies is present.",
    ],
    insurance:
      "Recommended — with the regional detail checked. Private hospitals in Manila are good, but island travel can put you a long way from a hospital, and most policies will not cover you in the parts of Mindanao Canada says to avoid entirely. Make sure evacuation is included.",
    officialUrl: "https://travel.gc.ca/destinations/philippines",
  },
  {
    slug: "indonesia",
    name: "Indonesia",
    region: "Asia",
    advisoryLevel: 2,
    regionalAdvisories: true,
    officialUpdated: "December 4, 2026",
    advisoryNote:
      "Exercise a high degree of caution due to political and social tensions and the threat of terrorism throughout the country. Canada says avoid non-essential travel to all the provinces of Indonesian Papua — except the islands of the Raja Ampat Regency in Southwest Papua — because of regular violent incidents, threats made against foreigners by militant groups and the risk of kidnapping. One more warning from the official page: deaths from methanol-adulterated alcohol have occurred in tourist areas including Bali, Lombok and the Gili Islands.",
    entry: [
      "A tourist visa is required — with a regular Canadian passport, you may obtain one in advance or on arrival at select points of entry. A round-trip or onward ticket is required for all types of visas.",
      "Your passport must be valid for at least 6 months beyond the date of entry and contain at least one blank page.",
      "The All Indonesia Declaration Form is mandatory — complete it before check-in, up to 72 hours before arrival, and save the QR code to show immigration and customs on arrival.",
      "Entering Bali? The Love Bali Tourist Levy applies on top of visa fees, paid directly through the levy's own website.",
    ],
    health: [
      "No vaccinations are required for entry when arriving from Canada — yellow fever proof is required only if you are coming from a country where yellow fever occurs. Hepatitis A and hepatitis B vaccination is recommended for all travellers.",
      "Dengue is a risk and there is no dengue vaccine available in Canada. Malaria is a risk in certain areas, and rabies is present, carried by dogs and other animals.",
    ],
    insurance:
      "Recommended. Private care in Bali and Jakarta is decent, but serious cases are evacuated to Singapore or Australia at very high cost. Scooter accidents are a leading cause of death and serious injury among foreigners — check your policy actually covers riding one.",
    officialUrl: "https://travel.gc.ca/destinations/indonesia",
  },
  {
    slug: "india",
    name: "India",
    region: "Asia",
    advisoryLevel: 2,
    regionalAdvisories: true,
    officialUpdated: "November 6, 2026",
    advisoryNote:
      "Exercise a high degree of caution due to the threat of terrorist attacks throughout the country. The regional warnings are stark: avoid all travel to the Union Territory of Jammu and Kashmir (Ladakh excluded) and to areas within 10 km of the Pakistan border, and avoid non-essential travel to Manipur.",
    entry: [
      "A tourist visa is required — there is no visa-free entry for Canadians. On a tourist visa you can stay up to 180 consecutive days, even when the visa's own validity is longer.",
      "Your passport must be valid for 6 months from the date of entry and contain at least two blank pages.",
      "Complete the e-Arrival Card online up to 72 hours before arrival, through the Indian Bureau of Immigration website, the Indian Visa portal or the official 'Indian Visa Su-Swagatam' app.",
      "Officials may ask for a return or onward ticket and proof of sufficient funds. Special permits are required for restricted and protected areas.",
    ],
    health: [
      "No vaccinations are required for entry when arriving from Canada — yellow fever proof is required only if you are coming from, or have transited through, a country where yellow fever occurs. Hepatitis A and hepatitis B vaccination is recommended for all travellers, and typhoid vaccination is recommended for most travellers to India.",
      "Dengue is a risk and there is no dengue vaccine available in Canada. Malaria is a risk in certain areas — a travel clinic can advise on antimalarials. Rabies is present.",
      "Trekking above 3,000 m? There is no commercial mountain rescue at that altitude, and altitude illness can be fatal.",
    ],
    insurance:
      "Recommended. Private hospitals in the major cities are good, but care in smaller centres varies and evacuation — including from the mountains — is expensive. And at Level 2 with 'avoid all travel' regions, your policy will not cover the places Canada tells you not to go.",
    officialUrl: "https://travel.gc.ca/destinations/india",
  },
  {
    slug: "china",
    name: "China",
    region: "Asia",
    advisoryLevel: 2,
    regionalAdvisories: true,
    officialUpdated: "November 3, 2026",
    advisoryNote:
      "Exercise a high degree of caution. Canada attaches no single 'due to' reason to the headline level, but the page flags arbitrary enforcement of local laws — including exit bans — invasive security measures in Xinjiang, and permit controls for Tibet. One specific area is rated higher: avoid non-essential travel to the flooded section of Road G216 in Gyirong County, near the Nepal border.",
    entry: [
      "Until December 31, 2026, Canadian passport holders are included in China's visa-waiver scheme: no tourist visa is required for stays of up to 30 days for eligible travellers. That window closes at the end of 2026 — check the official page before a 2027 trip.",
      "Your passport must be valid for at least 6 months on entry.",
      "Expect fingerprints to be taken on entry (travellers aged 14–70), and be ready to show proof of onward travel.",
      "All foreigners must register where they are staying with the local public security bureau within 24 hours of arrival — hotels normally do this at check-in.",
      "Tibet requires a Tibet Travel Permit arranged through an accredited agency; unaccompanied private visits are not allowed, and permits can be suspended without notice.",
    ],
    health: [
      "No vaccinations are required for entry when arriving from Canada — yellow fever proof is required only if you are coming from, or have transited through, a country where yellow fever occurs. Hepatitis A and hepatitis B vaccination is recommended for all travellers.",
      "Rabies is present, and dengue occurs. Parts of Tibet, Qinghai, western Sichuan and Xinjiang sit above 3,000 m, where altitude illness is a risk.",
    ],
    insurance:
      "Recommended. Hospitals in the major cities are modern, but visitors pay — often up front — and your provincial plan covers only a small amount. Evacuation from the western regions is a long, expensive flight; make sure it is covered.",
    officialUrl: "https://travel.gc.ca/destinations/china",
  },
  {
    slug: "brazil",
    name: "Brazil",
    region: "South America",
    advisoryLevel: 2,
    regionalAdvisories: true,
    officialUpdated: "October 26, 2026",
    advisoryNote:
      "Exercise a high degree of caution due to high crime rates and regular incidents of gang-related and other violence in urban areas. Canada says avoid all travel to Rio de Janeiro's Complexo da Maré and Complexo da Penha favela complexes, and avoid non-essential travel within 20 km of most land borders — 50 km for the Venezuela border.",
    entry: [
      "A tourist visa is required — the official page links Canadians to Brazil's eVisa system (run by VFS Global), so apply before you travel.",
      "Your passport must be valid for the duration of your stay.",
      "If you intend to stay more than 90 days, obtain an extension from the Federal Police before your authorised stay expires. Officials may ask for a return or onward ticket and proof of sufficient funds.",
    ],
    health: [
      "No proof of vaccination is required to enter, but yellow fever is a risk in Brazil and vaccination is recommended depending on your itinerary. Hepatitis A and hepatitis B vaccination is recommended for all travellers.",
      "Malaria is a risk in certain areas and seasons. Dengue and chikungunya also circulate — bite prevention matters, and there is no dengue vaccine available in Canada.",
    ],
    insurance:
      "Recommended. Private hospitals in São Paulo and Rio are good and expensive; public care is stretched. Check that your policy covers emergency care and evacuation — and remember it will not cover the favela areas Canada says to avoid entirely.",
    officialUrl: "https://travel.gc.ca/destinations/brazil",
  },
  {
    slug: "argentina",
    name: "Argentina",
    region: "South America",
    advisoryLevel: 1,
    regionalAdvisories: true,
    officialUpdated: "October 14, 2026",
    advisoryNote:
      "Canada's lowest advisory level overall — but with two regional upgrades: exercise a high degree of caution in the Greater Metropolitan Area of Buenos Aires due to crime, including petty crime and muggings, and in Rosario due to an increase in homicides linked to drug-related organized crime.",
    entry: [
      "No tourist visa is required. Your passport must be valid for the expected duration of your stay.",
      "Expect biometric checks — digital fingerprints and a digital photograph — on entry and on exit.",
      "Officials may ask to see a return or onward ticket and proof of sufficient funds.",
    ],
    health: [
      "No proof of vaccination is required to enter. Yellow fever is a risk in parts of Argentina and vaccination is recommended depending on your itinerary. Hepatitis A and hepatitis B vaccination is recommended for all travellers.",
      "Dengue is present — mosquito-bite prevention matters, and there is no dengue vaccine available in Canada.",
    ],
    insurance:
      "Recommended. Private care in Buenos Aires is good and can be surprisingly expensive for visitors, while your provincial plan covers only a small fraction of costs abroad.",
    officialUrl: "https://travel.gc.ca/destinations/argentina",
  },
  {
    slug: "colombia",
    name: "Colombia",
    region: "South America",
    advisoryLevel: 2,
    regionalAdvisories: true,
    officialUpdated: "December 9, 2026",
    advisoryNote:
      "Exercise a high degree of caution due to high levels of crime. The regional map is the real story: Canada says avoid all travel to a long list of border regions where illegal armed groups operate — including Arauca, much of Chocó and areas within 50 km of the Venezuela border — and avoid non-essential travel to several more departments and areas, including the city of Villavicencio in Meta (Caño Cristales is excluded from that warning).",
    entry: [
      "No tourist visa is required for stays of up to 90 days. The immigration officer sets your actual length of stay on arrival; stays can be extended to a maximum of 180 days per calendar year.",
      "Your passport must be valid for the duration of your stay.",
      "Complete the free Check-Mig electronic immigration form between 72 hours and 1 hour before your flight — it also applies to land, river and sea crossings.",
      "You must pay an entry fee on arrival; it is updated annually and can be paid by card on arrival or online in advance, and some travellers are exempt — including those whose destination is San Andrés or Providencia. Entering by land, make sure you get an entry stamp: a missing stamp means a fine.",
    ],
    health: [
      "Hepatitis A and hepatitis B vaccination is recommended for all travellers. Yellow fever is a risk in Colombia — vaccination is recommended depending on your itinerary, and proof of vaccination is required if you are arriving from Angola, Brazil, the Democratic Republic of the Congo or Uganda, including airport transits there.",
      "Malaria and dengue are risks in certain areas. Rabies is common, and treatment may be limited or unavailable locally.",
      "Bogotá sits at 2,600 m above sea level — altitude illness is a genuine risk in your first days.",
    ],
    insurance:
      "Recommended — and this is a destination where the fine print decides. Policies generally will not cover you in the 'avoid all travel' border regions, and a scopolamine drugging is a medical emergency as much as a crime. Evacuation coverage matters once you are outside the big cities.",
    officialUrl: "https://travel.gc.ca/destinations/colombia",
  },
  {
    slug: "panama",
    name: "Panama",
    region: "Central America",
    advisoryLevel: 1,
    regionalAdvisories: true,
    officialUpdated: "October 16, 2026",
    advisoryNote:
      "Canada's lowest advisory level overall — with regional upgrades that matter: exercise a high degree of caution in Colón Province and several named Panama City townships due to high levels of crime, and avoid all travel to the areas south of Metetí in the Darién and along the Mosquito Gulf.",
    entry: [
      "No tourist visa is required for stays of up to 180 days. To renew as a tourist you would have to leave the country for at least 30 days.",
      "Your passport must be valid for at least 3 months beyond the date you expect to leave Panama.",
      "Make sure you get an entry stamp — a missing stamp carries a US$1,000 fine. You will also register biometrics (fingerprints and a facial scan) at the port of entry.",
      "You are required to have the equivalent of US$500 or a credit card when entering, and immigration may ask for a return or onward ticket and proof of sufficient funds.",
    ],
    health: [
      "Hepatitis A and hepatitis B vaccination is recommended for all travellers. Yellow fever is a risk in Panama — vaccination is recommended depending on your itinerary, and proof is required if you are coming from a country where yellow fever occurs.",
      "Malaria is a risk in certain areas, and dengue and chikungunya also circulate — mosquito-bite prevention is the baseline protection.",
    ],
    insurance:
      "Recommended. Panama City has good private hospitals that bill accordingly, and your provincial plan covers only a small amount. If your plans point toward the Darién or the Mosquito Gulf, no policy fixes the problem — Canada says do not go.",
    officialUrl: "https://travel.gc.ca/destinations/panama",
  },
];

export function getCountry(slug: string): Country | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}
