import { Resend } from "resend";

/**
 * Lazily-instantiated Resend client. Kept out of module scope so a missing
 * API key only fails the request that needs it (not the whole build).
 */
let client: Resend | null = null;

function getClient(): Resend {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  if (!client) {
    client = new Resend(key);
  }
  return client;
}

type SendArgs = {
  subject: string;
  /** Visitor email — used as reply-to so you can answer directly. */
  replyTo: string;
  /** Rows rendered into the email body, in order. */
  rows: Array<{ label: string; value: string }>;
  intro: string;
};

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function sendLeadEmail({
  subject,
  replyTo,
  rows,
  intro,
}: SendArgs) {
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "NSH Website <onboarding@resend.dev>";
  const to = process.env.CONTACT_TO_EMAIL ?? "contact@nsh-group.com";

  const htmlRows = rows
    .filter((r) => r.value)
    .map(
      (r) => `
        <tr>
          <td style="padding:8px 16px;color:#8a8fa8;font-size:12px;text-transform:uppercase;letter-spacing:1px;white-space:nowrap;vertical-align:top;">${escapeHtml(
            r.label,
          )}</td>
          <td style="padding:8px 16px;color:#0a0e1a;font-size:14px;">${escapeHtml(
            r.value,
          ).replace(/\n/g, "<br/>")}</td>
        </tr>`,
    )
    .join("");

  const html = `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#f7f5f0;padding:24px;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e6e2d6;border-radius:8px;overflow:hidden;">
      <div style="background:#0a0e1a;padding:24px 28px;">
        <div style="color:#c9a84c;font-size:20px;font-weight:bold;letter-spacing:3px;">NSH GROUP</div>
        <div style="color:#8a8fa8;font-size:11px;letter-spacing:2px;text-transform:uppercase;">${escapeHtml(
          subject,
        )}</div>
      </div>
      <div style="padding:24px 28px;">
        <p style="color:#0a0e1a;font-size:14px;line-height:1.6;margin:0 0 16px;">${escapeHtml(
          intro,
        )}</p>
        <table style="width:100%;border-collapse:collapse;">${htmlRows}</table>
      </div>
    </div>
  </div>`;

  const text = `${intro}\n\n${rows
    .filter((r) => r.value)
    .map((r) => `${r.label}: ${r.value}`)
    .join("\n")}`;

  return getClient().emails.send({
    from,
    to,
    subject,
    replyTo,
    html,
    text,
  });
}
