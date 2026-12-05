import { createHmac, timingSafeEqual } from "crypto";

// Stripe's own libraries reject signatures older than five minutes, which
// stops a captured webhook from being replayed later.
const TOLERANCE_SECONDS = 300;

export const verifyWebhookSignature = (
  payload: Buffer,
  header: string | undefined,
  secret: string,
  nowMs = Date.now()
): boolean => {
  if (!header) return false;

  let timestamp = "";
  const signatures: Buffer[] = [];
  for (const part of header.split(",")) {
    const eq = part.indexOf("=");
    const key = part.slice(0, eq).trim();
    const value = part.slice(eq + 1).trim();
    if (key === "t") timestamp = value;
    else if (key === "v1") signatures.push(Buffer.from(value, "hex"));
  }

  const seconds = Number(timestamp);
  if (!timestamp || !Number.isInteger(seconds)) return false;
  if (Math.abs(nowMs / 1000 - seconds) > TOLERANCE_SECONDS) return false;

  const expected = createHmac("sha256", secret)
    .update(`${timestamp}.`)
    .update(payload)
    .digest();
  return signatures.some(sig => sig.length === expected.length && timingSafeEqual(sig, expected));
};

export type CheckoutSession = {
  id: string;
  payment_link: string | null;
  payment_status: "paid" | "unpaid" | "no_payment_required";
  customer_details: { email: string | null; name: string | null } | null;
  client_reference_id: string | null;
};

const SESSION_ID = /^cs_(test|live)_[A-Za-z0-9]{10,200}$/;

export const isCheckoutSessionId = (id: unknown): id is string =>
  typeof id === "string" && SESSION_ID.test(id);

export const getCheckoutSession = async (id: string): Promise<CheckoutSession | null> => {
  const key = process.env.STRIPE_API_KEY;
  if (!key) {
    console.error("STRIPE_API_KEY is missing");
    return null;
  }
  const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${key}` }
  });
  if (!res.ok) {
    if (res.status !== 404) {
      const text = await res.text();
      let message = text.slice(0, 200);
      try {
        message = JSON.parse(text)?.error?.message ?? message;
      } catch {
        // Not JSON (e.g. an HTML error page during an outage), so the raw
        // start of the body is the best clue.
      }
      console.error("Stripe session lookup failed", res.status, message);
    }
    return null;
  }
  return (await res.json()) as CheckoutSession;
};
