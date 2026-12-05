import type { CheckoutSession } from "common/lib/stripe";

// Meg's Stripe account may sell other things later, so only sessions from
// this guide's Payment Link count.
export const isLittleHandsPurchase = (session: CheckoutSession) => {
  const linkId = process.env.LITTLE_HANDS_PAYMENT_LINK_ID;
  if (!linkId) {
    console.error("LITTLE_HANDS_PAYMENT_LINK_ID is missing");
    return false;
  }
  return session.payment_link === linkId && session.payment_status === "paid";
};

// Checkout Session IDs are long and random, so the ID works as the buyer's
// download key and is checked against Stripe on every download.
export const littleHandsDownloadUrl = (origin: string, sessionId: string) =>
  `${origin}/api/little-hands?session=${encodeURIComponent(sessionId)}`;
