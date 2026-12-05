import { readFile } from "fs/promises";
import type { NextApiRequest, NextApiResponse } from "next";
import { getStore } from "@netlify/blobs";
import { isContactId, isSubscribed, resendConfig } from "common/lib/resend";

// Not in the repo: the repo is public.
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
