import type { NextApiRequest, NextApiResponse } from "next";
import { mailchimpConfig, subscribe } from "common/lib/mailchimp";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Body = { firstName?: unknown; email?: unknown; company?: unknown };

/**
 * POST { firstName, email } from the cheat sheet signup form.
 * Responds { status, id } where id is the member's Mailchimp unique_email_id,
 * used for their personal download link.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method" });
  }

  const body = (req.body ?? {}) as Body;
  // Hidden field that people never see; bots tend to fill it in.
  if (typeof body.company === "string" && body.company !== "") {
    return res.status(200).json({ status: "subscribed", id: "" });
  }

  const firstName = typeof body.firstName === "string" ? body.firstName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!firstName || firstName.length > 100) {
    return res.status(400).json({ error: "name" });
  }
  if (email.length > 254 || !EMAIL.test(email)) {
    return res.status(400).json({ error: "email" });
  }

  const cfg = mailchimpConfig();
  if (!cfg) {
    console.error("Mailchimp env vars are missing or invalid");
    return res.status(500).json({ error: "failed" });
  }

  const result = await subscribe(cfg, email, firstName);
  if (!result.ok) {
    const code = result.reason === "failed" ? 502 : 400;
    return res.status(code).json({ error: result.reason });
  }
  return res.status(200).json({ status: result.status, id: result.id });
}
