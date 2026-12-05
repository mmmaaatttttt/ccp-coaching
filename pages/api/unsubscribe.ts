import type { NextApiRequest, NextApiResponse } from "next";
import { isContactId, resendConfig, unsubscribe } from "common/lib/resend";

// POST only, so link scanners that open URLs in emails can't unsubscribe
// anyone by accident.
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("X-Robots-Tag", "noindex");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method" });
  }

  const id = req.query.id;
  if (!isContactId(id)) return res.status(400).json({ error: "id" });

  const cfg = resendConfig();
  if (!cfg) {
    console.error("Resend env vars are missing");
    return res.status(500).json({ error: "failed" });
  }

  const ok = await unsubscribe(cfg, id);
  return ok ? res.status(200).json({ ok: true }) : res.status(502).json({ error: "failed" });
}
