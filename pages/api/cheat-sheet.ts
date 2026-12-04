import { readFile } from "fs/promises";
import type { NextApiRequest, NextApiResponse } from "next";
import { getStore } from "@netlify/blobs";
import { isSubscribed, mailchimpConfig } from "common/lib/mailchimp";

// The PDF lives in Netlify Blobs (site-wide store), never in this public repo.
const BLOB_STORE = "guides";
const BLOB_KEY = "tricky-moments-cheat-sheet.pdf";

const loadPdf = async (): Promise<Buffer | null> => {
  // Local `next dev` has no Netlify Blobs; point this at a file instead.
  const devFile = process.env.CHEAT_SHEET_DEV_FILE;
  if (process.env.NODE_ENV === "development" && devFile) {
    return readFile(devFile);
  }
  const data = await getStore(BLOB_STORE).get(BLOB_KEY, { type: "arrayBuffer" });
  return data ? Buffer.from(data) : null;
};

/**
 * GET /api/cheat-sheet?id=<Mailchimp unique_email_id>
 *
 * The Mailchimp email links here with *|UNIQID|*. Current subscribers get
 * the PDF; anyone else is sent to the signup form.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("X-Robots-Tag", "noindex");
  const id = typeof req.query.id === "string" ? req.query.id : "";
  const signup = "/guides?link=inactive#cheat-sheet";

  if (!/^[a-z0-9]{1,32}$/i.test(id)) return res.redirect(302, signup);

  const cfg = mailchimpConfig();
  if (!cfg) {
    console.error("Mailchimp env vars are missing or invalid");
    return res.status(500).send("Download is not available right now.");
  }
  if (!(await isSubscribed(cfg, id))) return res.redirect(302, signup);

  const pdf = await loadPdf().catch(err => {
    console.error("Cheat sheet PDF could not be loaded", err);
    return null;
  });
  if (!pdf) {
    console.error(`Cheat sheet missing from blob store "${BLOB_STORE}" key "${BLOB_KEY}"`);
    return res.status(500).send("Download is not available right now.");
  }

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", 'inline; filename="Tricky Moments Cheat Sheet.pdf"');
  res.setHeader("Cache-Control", "private, no-store");
  return res.status(200).send(pdf);
}
