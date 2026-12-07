# TravelRights — travelrights.ca

A Caamo Labs project. Free tools for Canadian travellers: before you go,
and when it goes wrong.

- **Flight compensation checker** (`/flight-compensation`) — APPR
  (Canada), EU261, UK261 and US DOT refund rules.
- **Baggage rights checker** (`/baggage`) — Montreal Convention
  deadlines and steps for damaged, delayed and lost bags.
- **Passport situation finder** (`/passport`) — first-time, renewal,
  child, urgent, express, lost/stolen, damaged (Canadian).
- **Lost passport abroad** (`/lost-passport-abroad`) — the emergency
  checklist, fees and Canada's 24/7 Emergency Watch and Response Centre
  contacts.
- **Insurance verdict** (`/travel-insurance`) — should you buy, and
  what to check in coverage you already have. No affiliate links.
- **Country guides** (`/country/[slug]`) — Government of Canada
  advisory level, entry rules, health notes and insurance notes for 10
  destinations.

All rule data lives in `lib/travel.ts` as the single source of truth,
with official sources and a "checked December 2026" stamp. General
information, not legal advice.

## Development

```bash
npm install
npm run dev
npm run lint
npm run build
```

Next.js 16 + React 19 + Tailwind CSS 4. No database, no payments
(phase 2).
