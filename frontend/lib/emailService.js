import nodemailer from "nodemailer";
import { maskEmail } from "./securityStore";
import { logSecurityEvent } from "./securityLogger";

const MONO_FONT =
  "'IBM Plex Mono', 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace";
const SANS_FONT =
  "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

/**
 * Resolves Gmail SMTP configuration using a Google App Password.
 * Normalizes any spaces copy-pasted from Google's 16-character App Password UI.
 */
function getGmailConfig() {
  const user = (process.env.GMAIL_USER || process.env.SMTP_USER || "").trim();
  const rawPass =
    process.env.GMAIL_APP_PASSWORD ||
    process.env.SMTP_APP_PASSWORD ||
    process.env.SMTP_PASS ||
    "";
  const pass = rawPass.replace(/\s+/g, "");
  const from = (
    process.env.EMAIL_FROM ||
    (user ? `"Chinmaya Kumar Mishra — Security Gate" <${user}>` : "")
  ).trim();

  if (!user || !pass) {
    return null;
  }

  return { user, pass, from };
}

function createGmailTransporter(config) {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Shared monochrome security-terminal email wrapper matching the portfolio's
 * #050505 / #0B0B0D / #020203 aesthetic with subtle #22D3EE cyan telemetry accent.
 */
function buildTerminalEmailShell({
  title,
  badge,
  heading,
  subtitle,
  bodyHtml,
  footerNote,
}) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="dark">
  <title>${escapeHtml(title)}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=IBM+Plex+Mono:wght@400;600;700&display=swap">
</head>
<body style="margin:0;padding:0;background-color:#050505;color:#FFFFFF;font-family:${SANS_FONT};-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#050505;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background-color:#0B0B0D;border:1px solid #27272A;border-collapse:collapse;">
          <!-- Top Cyan Hairline -->
          <tr>
            <td style="height:2px;background-color:#22D3EE;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Terminal Window Header Bar -->
          <tr>
            <td style="padding:14px 24px;background-color:#020203;border-bottom:1px solid #27272A;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family:${MONO_FONT};font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#FFFFFF;">
                    <span style="display:inline-block;width:7px;height:7px;background-color:#22D3EE;margin-right:8px;vertical-align:middle;"></span>${escapeHtml(badge)}
                  </td>
                  <td align="right" style="font-family:${MONO_FONT};font-size:11px;color:#71717A;letter-spacing:0.06em;">
                    chinmayakumarmishra.sbs
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:28px 24px 24px 24px;">
              <h1 style="margin:0 0 10px 0;font-family:${MONO_FONT};font-size:20px;font-weight:700;letter-spacing:0.03em;color:#FFFFFF;text-transform:uppercase;">
                ${escapeHtml(heading)}
              </h1>
              <p style="margin:0 0 22px 0;font-family:${SANS_FONT};font-size:14px;line-height:1.6;color:#D4D4D8;">
                ${escapeHtml(subtitle)}
              </p>

              ${bodyHtml}
            </td>
          </tr>

          <!-- Footer Telemetry -->
          <tr>
            <td style="padding:16px 24px;background-color:#020203;border-top:1px solid #27272A;font-family:${MONO_FONT};font-size:11px;line-height:1.6;color:#71717A;">
              <div style="color:#A1A1AA;">$ echo &quot;${escapeHtml(footerNote)}&quot;</div>
              <div style="margin-top:4px;color:#52525B;">CHINMAYA KUMAR MISHRA // APPLICATION SECURITY &amp; SECURITY RESEARCH</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildKeyValueRows(rows) {
  return rows
    .map(
      ([label, value], index) => `
      <tr>
        <td style="padding:8px 12px;font-family:${MONO_FONT};font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#71717A;width:36%;${
          index < rows.length - 1 ? "border-bottom:1px solid #18181B;" : ""
        }">${escapeHtml(label)}</td>
        <td style="padding:8px 12px;font-family:${MONO_FONT};font-size:12px;color:#FFFFFF;word-break:break-word;${
          index < rows.length - 1 ? "border-bottom:1px solid #18181B;" : ""
        }">${escapeHtml(value)}</td>
      </tr>`
    )
    .join("");
}

/**
 * Sends a single-use OTP verification email via Nodemailer (Gmail App Password).
 * Fails closed when SMTP credentials are not configured outside automated tests.
 */
export async function sendOtpEmail({
  to,
  otp,
  purpose = "Resume & Contact Access",
  clientIp,
}) {
  const masked = maskEmail(to);
  const subject = `[AUTH] ${otp} — Verification Code (${purpose})`;
  const textContent = `ACCESS GATE // ${purpose.toUpperCase()}

Verification Code: ${otp}
Identity: ${masked}
Validity: 5 minutes (up to 5 attempts)

Enter this single-use token to unlock protected resources on chinmayakumarmishra.sbs.
If you did not initiate this request, ignore this email.`;

  const bodyHtml = `
    <!-- Key-Value Metadata Well -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#020203;border:1px solid #27272A;margin-bottom:20px;border-collapse:collapse;">
      ${buildKeyValueRows([
        ["Scope", purpose],
        ["Identity", masked],
        ["Token TTL", "300s (5 Minutes)"],
        ["Max Retries", "05 Attempts"],
      ])}
    </table>

    <!-- OTP Terminal Token Box -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#020203;border:1px solid #52525B;margin-bottom:20px;border-collapse:collapse;">
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #27272A;font-family:${MONO_FONT};font-size:11px;color:#22D3EE;letter-spacing:0.08em;">
          &gt; ONE_TIME_VERIFICATION_TOKEN
        </td>
      </tr>
      <tr>
        <td align="center" style="padding:22px 14px;">
          <span style="font-family:${MONO_FONT};font-size:34px;font-weight:700;letter-spacing:10px;color:#FFFFFF;user-select:all;">
            ${escapeHtml(otp)}
          </span>
        </td>
      </tr>
    </table>

    <p style="margin:0;font-family:${MONO_FONT};font-size:11px;line-height:1.6;color:#A1A1AA;">
      [NOTICE] Single-use HMAC-SHA256 bound token. Never forward this code. If you did not request access, disregard this message safely.
    </p>
  `;

  const htmlContent = buildTerminalEmailShell({
    title: subject,
    badge: "AUTH_GATE // VERIFY",
    heading: "Identity Verification Token",
    subtitle:
      "Use the single-use 6-digit token below to verify your email address and unlock protected resume documents and direct contact channels.",
    bodyHtml,
    footerNote: "ZERO-TRUST GATE // TLS_SMTP_DISPATCH_OK",
  });

  if (process.env.NODE_ENV === "test") {
    return { success: true, provider: "test" };
  }

  const gmailConfig = getGmailConfig();
  if (!gmailConfig) {
    logSecurityEvent({
      eventType: "OTP_DISPATCH_FAILED",
      ip: clientIp,
      emailMasked: masked,
      status: "FAILURE",
      metadata: { reason: "GMAIL_CREDENTIALS_NOT_CONFIGURED" },
    });
    return {
      success: false,
      code: "EMAIL_NOT_CONFIGURED",
      error:
        "Email verification delivery is currently unavailable (SMTP not configured).",
    };
  }

  try {
    const transporter = createGmailTransporter(gmailConfig);
    await transporter.sendMail({
      from: gmailConfig.from,
      to,
      subject,
      text: textContent,
      html: htmlContent,
    });

    logSecurityEvent({
      eventType: "OTP_DISPATCHED",
      ip: clientIp,
      emailMasked: masked,
      status: "SUCCESS",
      metadata: { provider: "gmail_smtp", purpose },
    });

    return { success: true, provider: "gmail_smtp" };
  } catch (err) {
    console.error("[EMAIL ERROR] Nodemailer Gmail dispatch failed:", err?.message || err);
    logSecurityEvent({
      eventType: "OTP_DISPATCH_FAILED",
      ip: clientIp,
      emailMasked: masked,
      status: "FAILURE",
      metadata: { provider: "gmail_smtp", code: err?.code || "SEND_ERROR" },
    });
    return {
      success: false,
      error: "Unable to send verification email right now. Please try again shortly.",
    };
  }
}

/**
 * Dispatches notification for project inquiries via Nodemailer Gmail SMTP.
 */
export async function sendInquiryEmail(inquiry) {
  const masked = maskEmail(inquiry.email);
  const subject = `[INQUIRY] ${inquiry.service} — ${inquiry.name}`;
  const timestamp = new Date().toISOString();

  const textContent = `New Project Inquiry Received

Name: ${inquiry.name}
Business Email: ${inquiry.email}
Phone / WhatsApp: ${inquiry.phone || "Not specified"}
Company / Organization: ${inquiry.company || "Not specified"}
Service Needed: ${inquiry.service}
Budget: ${inquiry.budget || "Not specified"}
Timeline: ${inquiry.timeline || "Not specified"}

Project Requirements & Scope:
------------------------------------------------------------------
${inquiry.description}
------------------------------------------------------------------

Received: ${timestamp}
Client IP: ${inquiry.clientIp}
`;

  const bodyHtml = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#020203;border:1px solid #27272A;margin-bottom:18px;border-collapse:collapse;">
      ${buildKeyValueRows([
        ["Sender", inquiry.name],
        ["Email", inquiry.email],
        ["Phone / WA", inquiry.phone || "Not specified"],
        ["Organization", inquiry.company || "Not specified"],
        ["Service", inquiry.service],
        ["Budget", inquiry.budget || "Not specified"],
        ["Timeline", inquiry.timeline || "Not specified"],
        ["Source IP", inquiry.clientIp || "unknown"],
      ])}
    </table>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#020203;border:1px solid #3F3F46;border-collapse:collapse;">
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #27272A;font-family:${MONO_FONT};font-size:11px;color:#22D3EE;letter-spacing:0.08em;">
          &gt; PAYLOAD // SCOPE_DETAILS
        </td>
      </tr>
      <tr>
        <td style="padding:14px;font-family:${SANS_FONT};font-size:13px;line-height:1.65;color:#E4E4E7;white-space:pre-wrap;word-break:break-word;">${escapeHtml(inquiry.description)}</td>
      </tr>
    </table>
  `;

  const htmlContent = buildTerminalEmailShell({
    title: subject,
    badge: "INBOUND // SERVICE_INQUIRY",
    heading: "New Engagement Inquiry",
    subtitle: `Submitted via validated API endpoint at ${timestamp}. Reply directly to respond to ${inquiry.name}.`,
    bodyHtml,
    footerNote: `LOGGED_EVENT // SERVICE=${inquiry.service}`,
  });

  return dispatchOwnerNotification({
    subject,
    textContent,
    htmlContent,
    replyTo: inquiry.email,
    eventType: "INQUIRY_DISPATCHED",
    ip: inquiry.clientIp,
    emailMasked: masked,
    metadata: { service: inquiry.service },
  });
}

/**
 * Dispatches general contact form submissions via Nodemailer Gmail SMTP.
 */
export async function sendContactMessageEmail(message) {
  const masked = maskEmail(message.email);
  const subject = `[CONTACT] ${message.topic} — ${message.name}`;
  const timestamp = new Date().toISOString();

  const textContent = `New Portfolio Contact Message

Name: ${message.name}
Reply Email: ${message.email}
Topic: ${message.topic}

Message:
------------------------------------------------------------------
${message.message}
------------------------------------------------------------------

Received: ${timestamp}
Client IP: ${message.clientIp}
`;

  const bodyHtml = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#020203;border:1px solid #27272A;margin-bottom:18px;border-collapse:collapse;">
      ${buildKeyValueRows([
        ["Sender", message.name],
        ["Email", message.email],
        ["Topic", message.topic],
        ["Timestamp", timestamp],
        ["Source IP", message.clientIp || "unknown"],
      ])}
    </table>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#020203;border:1px solid #3F3F46;border-collapse:collapse;">
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #27272A;font-family:${MONO_FONT};font-size:11px;color:#22D3EE;letter-spacing:0.08em;">
          &gt; PAYLOAD // MESSAGE_BODY
        </td>
      </tr>
      <tr>
        <td style="padding:14px;font-family:${SANS_FONT};font-size:13px;line-height:1.65;color:#E4E4E7;white-space:pre-wrap;word-break:break-word;">${escapeHtml(message.message)}</td>
      </tr>
    </table>
  `;

  const htmlContent = buildTerminalEmailShell({
    title: subject,
    badge: "INBOUND // DIRECT_MESSAGE",
    heading: "New Portfolio Message",
    subtitle: `Submitted via verified contact pipeline. Reply directly to reach ${message.name}.`,
    bodyHtml,
    footerNote: `LOGGED_EVENT // TOPIC=${message.topic}`,
  });

  return dispatchOwnerNotification({
    subject,
    textContent,
    htmlContent,
    replyTo: message.email,
    eventType: "CONTACT_MESSAGE_DISPATCHED",
    ip: message.clientIp,
    emailMasked: masked,
    metadata: { topic: message.topic },
  });
}

async function dispatchOwnerNotification({
  subject,
  textContent,
  htmlContent,
  replyTo,
  eventType,
  ip,
  emailMasked,
  metadata,
}) {
  if (process.env.NODE_ENV === "test") {
    return { success: true, provider: "test" };
  }

  const gmailConfig = getGmailConfig();
  const recipient = (
    process.env.NOTIFICATION_EMAIL ||
    process.env.OWNER_CONTACT_EMAIL ||
    gmailConfig?.user ||
    ""
  ).trim();

  if (!gmailConfig || !recipient) {
    logSecurityEvent({
      eventType: `${eventType}_SKIPPED`,
      ip,
      emailMasked,
      status: "INFO",
      metadata: { reason: "GMAIL_CREDENTIALS_NOT_CONFIGURED", ...metadata },
    });
    return {
      success: false,
      code: "EMAIL_NOT_CONFIGURED",
      error: "Email transport is not configured.",
    };
  }

  try {
    const transporter = createGmailTransporter(gmailConfig);
    await transporter.sendMail({
      from: gmailConfig.from,
      to: recipient,
      replyTo,
      subject,
      text: textContent,
      html: htmlContent,
    });

    logSecurityEvent({
      eventType,
      ip,
      emailMasked,
      status: "SUCCESS",
      metadata: { provider: "gmail_smtp", ...metadata },
    });

    return { success: true, provider: "gmail_smtp" };
  } catch (err) {
    console.error(`[EMAIL ERROR] ${eventType} failed:`, err?.message || err);
    return {
      success: false,
      error: "External email dispatch failed.",
    };
  }
}
