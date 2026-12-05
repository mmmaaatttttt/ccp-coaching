import { readFile } from "fs/promises";
import { getStore } from "@netlify/blobs";

// Not in the repo: the repo is public.
const BLOB_STORE = "guides";

export const loadGuidePdf = async (key: string, devFileEnv: string): Promise<Buffer | null> => {
  // Local `next dev` has no Netlify Blobs; point this at a file instead.
  const devFile = process.env[devFileEnv];
  if (process.env.NODE_ENV === "development" && devFile) {
    return readFile(devFile);
  }
  try {
    const data = await getStore(BLOB_STORE).get(key, { type: "arrayBuffer" });
    if (data) return Buffer.from(data);
    console.error(`Missing from blob store "${BLOB_STORE}": "${key}"`);
  } catch (err) {
    console.error(`Blob store "${BLOB_STORE}" read failed for "${key}"`, err);
  }
  return null;
};
