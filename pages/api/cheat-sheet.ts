import type { NextApiRequest, NextApiResponse } from "next";
import { loadGuidePdf } from "common/lib/guide-pdf";
import { isContactId, isSubscribed, resendConfig } from "common/lib/resend";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("X-Robots-Tag", "noindex");
  const id = typeof req.query.id === "string" ? req.query.id : "";
  const signup = "/guides?link=inactive#cheat-sheet";

  if (!isContactId(id)) return res.redirect(302, signup);

  const cfg = resendConfig();
  if (!cfg) {
    console.error("Resend env vars are missing");
    return res.status(500).send("Download is not available right now.");
  }
  if (!(await isSubscribed(cfg, id))) return res.redirect(302, signup);

  const pdf = await loadGuidePdf("tricky-moments-cheat-sheet.pdf", "CHEAT_SHEET_DEV_FILE");
  if (!pdf) return res.status(500).send("Download is not available right now.");

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", 'inline; filename="Tricky Moments Cheat Sheet.pdf"');
  res.setHeader("Cache-Control", "private, no-store");
  return res.status(200).send(pdf);
}
