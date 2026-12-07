import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Claim Kit entitlement, stored the way RentalRights stores its
 * Document Pack entitlement (lib/entitlements.ts there): in an
 * httpOnly cookie, because this site has no accounts and no database.
 * The payload is HMAC-signed with the Stripe secret key, so a visitor
 * can't mint themselves the kit by hand-editing a cookie. Grants
 * happen only in /api/billing/confirm, after Stripe verifies the
 * checkout session.
 *
 * Known v1 limits (disclosed on the success page):
 * - The entitlement lives in ONE browser. Paying on a phone doesn't
 *   unlock a laptop, and clearing cookies loses it.
 * - Rotating STRIPE_SECRET_KEY invalidates existing entitlement
 *   cookies.
 * - There is no receipt-based recovery in v1: a buyer who loses the
 *   cookie has no self-serve way back in yet.
 */

const COOKIE_NAME = "tr_ent";
// 400 days — the most browsers will store. The kit is a one-time
// purchase with no expiry, so the cookie carries no `until`.
const MAX_AGE = 60 * 60 * 24 * 400;
/** Checkout sessions already granted, kept to make granting idempotent. */
const MAX_SESSIONS = 25;

export interface Entitlements {
  /** The visitor owns the Claim Kit. */
  kit: boolean;
  /** Checkout session ids already granted (idempotency). */
  sessions: string[];
}

// A factory, not a shared constant: grantKit() mutates the object it
// is given, so every caller must get a fresh empty entitlements
// object. Returning one shared EMPTY would let a grant on a warm
// server instance leak into later cookie-less requests.
function emptyEntitlements(): Entitlements {
  return { kit: false, sessions: [] };
}

function signingKey(): string | null {
  return process.env.STRIPE_SECRET_KEY ?? null;
}

function encode(ent: Entitlements, key: string): string {
  const payload = Buffer.from(JSON.stringify(ent), "utf8").toString(
    "base64url",
  );
  const sig = createHmac("sha256", key).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

function decode(raw: string, key: string): Entitlements {
  const dot = raw.lastIndexOf(".");
  if (dot <= 0) return emptyEntitlements();
  const payload = raw.slice(0, dot);
  const sig = raw.slice(dot + 1);
  const expected = createHmac("sha256", key)
    .update(payload)
    .digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return emptyEntitlements();
  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as Entitlements;
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      typeof parsed.kit !== "boolean" ||
      !Array.isArray(parsed.sessions)
    ) {
      return emptyEntitlements();
    }
    return parsed;
  } catch {
    return emptyEntitlements();
  }
}

export async function getEntitlements(): Promise<Entitlements> {
  const key = signingKey();
  if (!key) return emptyEntitlements();
  const store = await cookies();
  const raw = store.get(COOKIE_NAME)?.value;
  if (!raw) return emptyEntitlements();
  return decode(raw, key);
}

export async function setEntitlements(ent: Entitlements): Promise<void> {
  const key = signingKey();
  if (!key) return;
  const store = await cookies();
  store.set(COOKIE_NAME, encode(ent, key), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

/**
 * Apply a verified Claim Kit purchase. Idempotent per checkout
 * session: re-confirming the same session changes nothing. Returns
 * true when the kit was newly granted.
 */
export function grantKit(ent: Entitlements, sessionId: string): boolean {
  if (ent.sessions.includes(sessionId)) return false;
  ent.kit = true;
  ent.sessions = [...ent.sessions, sessionId].slice(-MAX_SESSIONS);
  return true;
}
