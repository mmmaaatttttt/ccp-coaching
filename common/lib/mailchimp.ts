// Server-only helpers for Meg's Mailchimp audience. Used by the API routes.
import { createHash } from "crypto";

type Config = {
  apiKey: string;
  audienceId: string;
  tag: string;
  base: string;
};

/** Reads the Mailchimp settings from env vars, or null if any are missing. */
export const mailchimpConfig = (): Config | null => {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  const tag = process.env.MAILCHIMP_GUIDE_TAG;
  if (!apiKey || !audienceId || !tag) return null;
  // The data center (e.g. "us21") is the part of the key after the dash.
  const dc = apiKey.split("-").pop() ?? "";
  if (!/^[a-z]+\d+$/.test(dc)) return null;
  return { apiKey, audienceId, tag, base: `https://${dc}.api.mailchimp.com/3.0` };
};

type MailchimpResponse = {
  ok: boolean;
  status: number;
  // Mailchimp's JSON body (a member, a list of members, or an error).
  data: Record<string, unknown> | null;
};

const call = async (
  cfg: Config,
  method: "GET" | "PUT" | "PATCH" | "POST",
  path: string,
  body?: unknown
): Promise<MailchimpResponse> => {
  const res = await fetch(`${cfg.base}${path}`, {
    method,
    headers: {
      Authorization: `Basic ${Buffer.from(`ccp:${cfg.apiKey}`).toString("base64")}`,
      "Content-Type": "application/json"
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, data };
};

const memberPath = (cfg: Config, email: string) => {
  const hash = createHash("md5").update(email.toLowerCase()).digest("hex");
  return `/lists/${cfg.audienceId}/members/${hash}`;
};

export type SubscribeResult =
  | { ok: true; status: "subscribed" | "pending"; id: string }
  | { ok: false; reason: "invalid" | "blocked" | "failed" };

/**
 * Adds or updates the member and tags them, which starts the Customer
 * Journey that emails the cheat sheet. Existing subscribers are tagged too.
 *
 * People who unsubscribed before can't be re-subscribed through the API,
 * so they are set to "pending" and Mailchimp emails them a confirmation.
 */
export const subscribe = async (
  cfg: Config,
  email: string,
  firstName: string
): Promise<SubscribeResult> => {
  const path = memberPath(cfg, email);
  const res = await call(cfg, "PUT", path, {
    email_address: email,
    status_if_new: "subscribed",
    merge_fields: { FNAME: firstName }
  });

  let member = res.data;
  if (!res.ok) {
    const title = String(res.data?.title ?? "");
    if (title !== "Member In Compliance State") {
      console.error("Mailchimp upsert failed", res.status, title, res.data?.detail);
      return { ok: false, reason: title === "Invalid Resource" ? "invalid" : "failed" };
    }
    member = null;
  }

  let status = String(member?.status ?? "unsubscribed");
  if (status === "cleaned") return { ok: false, reason: "blocked" };
  if (status === "unsubscribed") {
    const pending = await call(cfg, "PATCH", path, { status: "pending" });
    if (!pending.ok) {
      console.error("Mailchimp resubscribe failed", pending.status, pending.data?.title);
      return { ok: false, reason: "failed" };
    }
    member = pending.data;
    status = "pending";
  }

  const tagged = await call(cfg, "POST", `${path}/tags`, {
    tags: [{ name: cfg.tag, status: "active" }]
  });
  if (!tagged.ok) {
    console.error("Mailchimp tag failed", tagged.status, tagged.data?.title);
    return { ok: false, reason: "failed" };
  }

  return {
    ok: true,
    status: status === "subscribed" ? "subscribed" : "pending",
    id: String(member?.unique_email_id ?? "")
  };
};

/** True if the member with this unique_email_id is currently subscribed. */
export const isSubscribed = async (cfg: Config, uniqueId: string) => {
  const query = new URLSearchParams({
    unique_email_id: uniqueId,
    fields: "members.status"
  });
  const res = await call(cfg, "GET", `/lists/${cfg.audienceId}/members?${query}`);
  if (!res.ok) {
    console.error("Mailchimp lookup failed", res.status, res.data?.title);
    return false;
  }
  const members = (res.data?.members ?? []) as { status?: string }[];
  return members.some(m => m.status === "subscribed");
};
