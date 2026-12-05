type Config = {
  apiKey: string;
  from: string;
  replyTo?: string;
  segmentId?: string;
};

const API = "https://api.resend.com";

export const resendConfig = (): Config | null => {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  if (!apiKey || !from) return null;
  return {
    apiKey,
    from,
    replyTo: process.env.RESEND_REPLY_TO || undefined,
    segmentId: process.env.RESEND_SEGMENT_ID || undefined
  };
};

type ResendResponse = {
  ok: boolean;
  status: number;
  data: Record<string, unknown> | null;
};

const call = async (
  cfg: Config,
  method: "GET" | "POST" | "PATCH",
  path: string,
  body?: Record<string, unknown>,
  extraHeaders?: Record<string, string>
): Promise<ResendResponse> => {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${cfg.apiKey}`,
      "Content-Type": "application/json",
      ...extraHeaders
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, data };
};

const contactPath = (idOrEmail: string) => `/contacts/${encodeURIComponent(idOrEmail)}`;

// Signing up is an explicit opt-in, so someone who unsubscribed in the past
// is subscribed again.
export const upsertContact = async (
  cfg: Config,
  email: string,
  firstName: string
): Promise<string | null> => {
  const existing = await call(cfg, "GET", contactPath(email));

  if (existing.ok && typeof existing.data?.id === "string") {
    const updated = await call(cfg, "PATCH", contactPath(existing.data.id), {
      first_name: firstName,
      unsubscribed: false
    });
    if (!updated.ok) {
      console.error("Resend contact update failed", updated.status, updated.data?.message);
      return null;
    }
    return existing.data.id;
  }

  if (existing.status !== 404) {
    console.error("Resend contact lookup failed", existing.status, existing.data?.message);
    return null;
  }

  const created = await call(cfg, "POST", "/contacts", {
    email,
    first_name: firstName,
    unsubscribed: false,
    ...(cfg.segmentId ? { segments: [{ id: cfg.segmentId }] } : {})
  });
  if (!created.ok || typeof created.data?.id !== "string") {
    console.error("Resend contact create failed", created.status, created.data?.message);
    return null;
  }
  return created.data.id;
};

type Email = {
  to: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
  tag: string;
  // Resend drops a repeat send with the same key for 24 hours, so retried
  // webhooks don't email twice.
  idempotencyKey?: string;
};

export const sendEmail = async (cfg: Config, email: Email): Promise<boolean> => {
  const res = await call(
    cfg,
    "POST",
    "/emails",
    {
      from: cfg.from,
      to: email.to,
      subject: email.subject,
      html: email.html,
      text: email.text,
      ...(cfg.replyTo ? { reply_to: cfg.replyTo } : {}),
      ...(email.headers ? { headers: email.headers } : {}),
      tags: [{ name: "type", value: email.tag }]
    },
    email.idempotencyKey ? { "Idempotency-Key": email.idempotencyKey } : undefined
  );
  if (!res.ok) {
    console.error("Resend send failed", res.status, res.data?.message);
  }
  return res.ok;
};

export const unsubscribe = async (cfg: Config, contactId: string) => {
  const res = await call(cfg, "PATCH", contactPath(contactId), { unsubscribed: true });
  // A contact that no longer exists can't be emailed either.
  if (res.status === 404) return true;
  if (!res.ok) {
    console.error("Resend unsubscribe failed", res.status, res.data?.message);
  }
  return res.ok;
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const isContactId = (id: unknown): id is string =>
  typeof id === "string" && UUID.test(id);

export const isSubscribed = async (cfg: Config, contactId: string) => {
  const res = await call(cfg, "GET", contactPath(contactId));
  if (!res.ok) {
    if (res.status !== 404) {
      console.error("Resend contact lookup failed", res.status, res.data?.message);
    }
    return false;
  }
  return res.data?.unsubscribed === false;
};
