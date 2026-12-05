import type { NextApiRequest, NextApiResponse } from "next";
import { loadGuidePdf } from "common/lib/guide-pdf";
import { isLittleHandsPurchase } from "common/lib/little-hands";
import { getCheckoutSession, isCheckoutSessionId } from "common/lib/stripe";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("X-Robots-Tag", "noindex");
  const id = req.query.session;
  const card = "/guides?purchase=inactive#little-hands";

  if (!isCheckoutSessionId(id)) return res.redirect(302, card);

  const session = await getCheckoutSession(id);
  if (!session || !isLittleHandsPurchase(session)) return res.redirect(302, card);

  const pdf = await loadGuidePdf("little-hands-big-say.pdf", "LITTLE_HANDS_DEV_FILE");
  if (!pdf) return res.status(500).send("Download is not available right now.");

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", 'inline; filename="Little Hands, Big Say.pdf"');
  res.setHeader("Cache-Control", "private, no-store");
  return res.status(200).send(pdf);
}
