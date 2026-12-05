const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

const HELP_EMAIL = "meg@ccpcoaching.com";

// DRAFT copy throughout, for Meg's approval. This is a receipt-style email,
// not marketing, so it has no unsubscribe link and no sales pitch.
export const littleHandsEmail = (fullName: string, downloadUrl: string, siteUrl: string) => {
  const firstName = fullName.trim().split(/\s+/)[0] ?? "";
  const greeting = firstName ? `Hi ${firstName},` : "Hi there,";

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;background:#fcfbf8;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;font-family:Helvetica,Arial,sans-serif;color:#23302c;font-size:17px;line-height:1.6;">
  <tr><td style="padding:32px 24px;">
    <p style="margin:0 0 16px;">${escapeHtml(greeting)}</p>
    <p style="margin:0 0 24px;">Thank you for buying Little Hands, Big Say. Here's your guide.</p>
    <p style="margin:0 0 28px;"><a href="${escapeHtml(downloadUrl)}" style="display:inline-block;background:#157a66;color:#ffffff;text-decoration:none;font-weight:bold;padding:14px 28px;border-radius:999px;">Download the guide</a></p>
    <p style="margin:0 0 16px;">Keep this email: the link keeps working, so you can download the guide again any time.</p>
    <p style="margin:0 0 24px;">Any trouble with the download? Email me at <a href="mailto:${HELP_EMAIL}" style="color:#157a66;">${HELP_EMAIL}</a>.</p>
    <p style="margin:0;">Warmly,<br>Meg</p>
  </td></tr>
  <tr><td style="padding:0 24px 32px;font-size:13px;color:#51605b;">
    Conscious Connected Parenting · <a href="${escapeHtml(siteUrl)}" style="color:#51605b;text-decoration:underline;">ccpcoaching.com</a><br>
    Your payment receipt comes separately, from Link (Stripe).
  </td></tr>
</table>
</body>
</html>`;

  const text = `${greeting}

Thank you for buying Little Hands, Big Say. Here's your guide:
${downloadUrl}

Keep this email: the link keeps working, so you can download the guide again any time.

Any trouble with the download? Email me at ${HELP_EMAIL}.

Warmly,
Meg

Conscious Connected Parenting · ${siteUrl}
Your payment receipt comes separately, from Link (Stripe).`;

  return { subject: "Your copy of Little Hands, Big Say", html, text };
};
