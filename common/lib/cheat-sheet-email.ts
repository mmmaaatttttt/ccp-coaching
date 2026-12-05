const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// CAN-SPAM requires a postal address in every marketing email.
const POSTAL_ADDRESS = "10685-B Hazelhurst Dr. #44307, Houston, TX 77043, USA";
// Zero-width non-joiners stop Gmail and Apple Mail from turning the address
// into a maps link.
const POSTAL_ADDRESS_HTML =
  "10685-B Hazel&zwnj;hurst Dr. #44307, Hous&zwnj;ton, TX 77&zwnj;043, USA";

export const cheatSheetEmail = (
  firstName: string,
  downloadUrl: string,
  siteUrl: string,
  unsubscribeUrl: string
) => {
  const name = firstName.trim();
  const greeting = name ? `Hi ${name},` : "Hi there,";
  const bookUrl = `${siteUrl}/contact`;
  const button = (href: string, label: string, bg: string, fg: string) =>
    `<a href="${escapeHtml(href)}" style="display:inline-block;background:${bg};color:${fg};text-decoration:none;font-weight:bold;padding:14px 28px;border-radius:999px;">${label}</a>`;

  const html = `<!doctype html>
<html lang="en">
<head>
<style>
  /* If a mail app still auto-links the address, keep it footer-gray. */
  a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font: inherit !important; }
  u + #body a { color: inherit; text-decoration: none; font: inherit; }
</style>
</head>
<body id="body" style="margin:0;background:#fcfbf8;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;font-family:Helvetica,Arial,sans-serif;color:#23302c;font-size:17px;line-height:1.6;">
  <tr><td style="padding:32px 24px;">
    <p style="margin:0 0 16px;">${escapeHtml(greeting)}</p>
    <p style="margin:0 0 24px;">Here's your Tricky Moments Cheat Sheet.</p>
    <p style="margin:0 0 28px;">${button(downloadUrl, "Download the cheat sheet", "#157a66", "#ffffff")}</p>
    <p style="margin:0 0 16px;">Print it out and keep it somewhere handy, like the fridge, for the next time things get tricky.</p>
    <p style="margin:0 0 24px;">If you'd like support putting these ideas into practice, I offer a free discovery call.</p>
    <p style="margin:0 0 28px;">${button(bookUrl, "Book a free discovery call", "#f9dccb", "#0f5547")}</p>
    <p style="margin:0;">Warmly,<br>Meg</p>
  </td></tr>
  <tr><td style="padding:0 24px 32px;font-size:13px;color:#51605b;">
    Conscious Connected Parenting · <a href="${escapeHtml(siteUrl)}" style="color:#51605b;text-decoration:underline;">ccpcoaching.com</a><br>
    ${POSTAL_ADDRESS_HTML}<br>
    Don't want emails from Meg? <a href="${escapeHtml(unsubscribeUrl)}" style="color:#51605b;text-decoration:underline;">Unsubscribe</a>
  </td></tr>
</table>
</body>
</html>`;

  const text = `${greeting}

Here's your Tricky Moments Cheat Sheet:
${downloadUrl}

Print it out and keep it somewhere handy, like the fridge, for the next time things get tricky.

If you'd like support putting these ideas into practice, I offer a free discovery call:
${bookUrl}

Warmly,
Meg

Conscious Connected Parenting · ${siteUrl}
${POSTAL_ADDRESS}
Don't want emails from Meg? Unsubscribe: ${unsubscribeUrl}`;

  return { subject: "Your Tricky Moments Cheat Sheet", html, text };
};
