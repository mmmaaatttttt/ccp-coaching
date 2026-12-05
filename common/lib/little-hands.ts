import type { CheckoutSession } from "common/lib/stripe";

// Stripe doesn't offer its promotional-emails consent box on Managed Payments
// links, so the card's opt-in checkbox rides along in the Payment Link URL.
export const NEWSLETTER_OPT_IN = "newsletter-opt-in";

export const littleHandsBuyUrl = (linkUrl: string, optIn: boolean) => {
  if (!optIn) return linkUrl;
  const url = new URL(linkUrl);
  url.searchParams.set("client_reference_id", NEWSLETTER_OPT_IN);
  return url.toString();
};

// Meg's Stripe account may sell other things later, so only sessions from
// this guide's Payment Link count.
export const isLittleHandsPurchase = (session: CheckoutSession) => {
  const linkId = process.env.LITTLE_HANDS_PAYMENT_LINK_ID;
  if (!linkId) {
    console.error("LITTLE_HANDS_PAYMENT_LINK_ID is missing");
    return false;
  }
  // A 100%-off promotion code completes checkout with nothing to pay, and that
  // buyer is owed the guide too.
  return (
    session.payment_link === linkId &&
    (session.payment_status === "paid" || session.payment_status === "no_payment_required")
  );
};

// Checkout Session IDs are long and random, so the ID works as the buyer's
// download key and is checked against Stripe on every download.
export const littleHandsDownloadUrl = (origin: string, sessionId: string) =>
  `${origin}/api/little-hands?session=${encodeURIComponent(sessionId)}`;
