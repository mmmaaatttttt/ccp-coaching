import type { NextApiRequest } from "next";

const PRODUCTION = "https://www.ccpcoaching.com";

// Hosts allowed in links we email out. Anything else (a spoofed Host header)
// falls back to the production site.
const allowed = [
  /^(www\.)?ccpcoaching\.com$/,
  /^([a-z0-9-]+--)?delightful-biscochitos-0b3dba\.netlify\.app$/,
  /^localhost(:\d+)?$/
];

// Preview deploys link to themselves.
export const siteOrigin = (req: NextApiRequest) => {
  const header = req.headers["x-forwarded-host"] ?? req.headers.host ?? "";
  const host = (Array.isArray(header) ? header[0] : header).split(",")[0].trim().toLowerCase();
  if (!allowed.some(re => re.test(host))) return PRODUCTION;
  return host.startsWith("localhost") ? `http://${host}` : `https://${host}`;
};
