import type { NextApiRequest, NextApiResponse } from "next";
import { littleHandsEmail } from "common/lib/little-hands-email";
import {
  NEWSLETTER_OPT_IN,
  isLittleHandsPurchase,
  littleHandsDownloadUrl
} from "common/lib/little-hands";
import { resendConfig, sendEmail, upsertContact } from "common/lib/resend";
import { siteOrigin } from "common/lib/site-origin";
import { type CheckoutSession, verifyWebhookSignature } from "common/lib/stripe";

// The signature covers the exact bytes Stripe sent, so Next must not parse them.
export const config = { api: { bodyParser: false } };

const readBody = async (req: NextApiRequest) => {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
};

type StripeEvent = {
  type: string;
  data: { object: CheckoutSession };
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method" });
  }

  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const cfg = resendConfig();
  if (!secret || !cfg) {
    console.error("Stripe webhook secret or Resend env vars are missing");
    return res.status(500).json({ error: "config" });
  }

  const body = await readBody(req);
  const signature = req.headers["stripe-signature"];
  if (!verifyWebhookSignature(body, Array.isArray(signature) ? signature[0] : signature, secret)) {
    return res.status(400).json({ error: "signature" });
  }

  const event = JSON.parse(body.toString("utf8")) as StripeEvent;
  // A delayed payment method completes the session unpaid; the async event
  // follows once the money arrives.
  if (
    event.type !== "checkout.session.completed" &&
    event.type !== "checkout.session.async_payment_succeeded"
  ) {
    return res.status(200).json({ ignored: event.type });
  }

  const session = event.data.object;
  if (!isLittleHandsPurchase(session)) return res.status(200).json({ ignored: "session" });

  const email = session.customer_details?.email;
  if (!email) {
    console.error("Paid Little Hands session has no email", session.id);
    return res.status(200).json({ ignored: "email" });
  }
  const name = session.customer_details?.name ?? "";

  const origin = siteOrigin(req);
  const sent = await sendEmail(cfg, {
    to: email,
    ...littleHandsEmail(name, littleHandsDownloadUrl(origin, session.id), origin),
    tag: "little-hands",
    idempotencyKey: `little-hands/${session.id}`
  });
  // A non-2xx response makes Stripe retry the webhook.
  if (!sent) return res.status(502).json({ error: "email" });

  // Buying doesn't join the list; only the opt-in checkbox on the card does.
  if (session.client_reference_id === NEWSLETTER_OPT_IN) {
    const firstName = name.trim().split(/\s+/)[0] ?? "";
    const contactId = await upsertContact(cfg, email.toLowerCase(), firstName);
    if (!contactId) return res.status(502).json({ error: "contact" });
  }

  return res.status(200).json({ ok: true });
}
