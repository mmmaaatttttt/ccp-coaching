import type { NextApiRequest, NextApiResponse } from "next";
import { cheatSheetEmail } from "common/lib/cheat-sheet-email";
import { resendConfig, sendEmail, upsertContact } from "common/lib/resend";
import { siteOrigin } from "common/lib/site-origin";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Body = { firstName?: unknown; email?: unknown; company?: unknown };

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method" });
  }

  const body = (req.body ?? {}) as Body;
  // Honeypot: only bots fill in this hidden field.
  if (typeof body.company === "string" && body.company !== "") {
    return res.status(200).json({ ok: true });
  }

  const firstName = typeof body.firstName === "string" ? body.firstName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!firstName || firstName.length > 100) {
    return res.status(400).json({ error: "name" });
  }
  if (email.length > 254 || !EMAIL.test(email)) {
    return res.status(400).json({ error: "email" });
  }

  const cfg = resendConfig();
  if (!cfg) {
    console.error("Resend env vars are missing");
    return res.status(500).json({ error: "failed" });
  }

  const id = await upsertContact(cfg, email, firstName);
  if (!id) return res.status(502).json({ error: "failed" });

  const origin = siteOrigin(req);
  const query = `id=${encodeURIComponent(id)}`;
  const downloadUrl = `${origin}/api/cheat-sheet?${query}`;
  const unsubscribeUrl = `${origin}/unsubscribe?${query}`;
  const sent = await sendEmail(cfg, {
    to: email,
    ...cheatSheetEmail(firstName, downloadUrl, origin, unsubscribeUrl),
    tag: "cheat-sheet",
    // One-click unsubscribe (RFC 8058): mail apps POST to this URL directly.
    headers: {
      "List-Unsubscribe": `<${origin}/api/unsubscribe?${query}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click"
    }
  });
  // The email is the only way to get the PDF, so a failed send is an error.
  if (!sent) return res.status(502).json({ error: "failed" });
  return res.status(200).json({ ok: true });
}
