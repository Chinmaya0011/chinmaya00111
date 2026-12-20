import nodemailer from "nodemailer";
import { maskEmail } from "./securityStore";
import { logSecurityEvent } from "./securityLogger";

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
  const safePurpose = escapeHtml(purpose);
  const subject = `Verification Code — Chinmaya Kumar Mishra (${purpose})`;
  const textContent = `Hello,

You requested verified access (${purpose}) on Chinmaya Kumar Mishra's portfolio.

Your one-time verification code is: ${otp}

This code expires in 5 minutes and accepts up to 5 attempts.
If you did not request this code, you can safely ignore this message.`;

  const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #050505; color: #FFFFFF; margin: 0; padding: 32px 16px;">
  <div style="max-width: 520px; margin: 0 auto; background: #0B0B0D; border: 1px solid #27272A; padding: 32px;">
    <div style="font-family: monospace; font-size: 11px; color: #A1A1AA; letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 12px;">
      ACCESS GATE // ${safePurpose}
    </div>
    <h2 style="font-size: 22px; font-weight: 600; color: #FFFFFF; margin: 0 0 14px 0;">
      Verify Your Email Address
    </h2>
    <p style="font-size: 14px; line-height: 1.6; color: #D4D4D8; margin: 0 0 22px 0;">
      Enter the single-use verification code below to unlock protected resume and direct contact channels:
    </p>
    <div style="background-color: #050505; border: 1px solid #52525B; padding: 18px; text-align: center; margin-bottom: 22px;">
      <span style="font-family: monospace; font-size: 30px; font-weight: 700; letter-spacing: 8px; color: #FFFFFF;">
        ${escapeHtml(otp)}
      </span>
    </div>
    <p style="font-size: 12px; color: #A1A1AA; line-height: 1.5; margin: 0 0 20px 0;">
      This code expires strictly in <strong style="color:#FFFFFF;">5 minutes</strong> and allows up to 5 attempts. If you did not request this verification, disregard this email.
    </p>
    <div style="border-top: 1px solid #27272A; padding-top: 14px; font-family: monospace; font-size: 11px; color: #71717A;">
      Chinmaya Kumar Mishra · Application Security · chinmayakumarmishra.sbs
    </div>
  </div>
</body>
</html>`;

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
  const subject = `[Project Inquiry] ${inquiry.service} — ${inquiry.name}`;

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

Received: ${new Date().toISOString()}
Client IP: ${inquiry.clientIp}
`;

  return dispatchOwnerNotification({
    subject,
    textContent,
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
  const subject = `[Portfolio Contact] ${message.topic} — ${message.name}`;

  const textContent = `New Portfolio Contact Message

Name: ${message.name}
Reply Email: ${message.email}
Topic: ${message.topic}

Message:
------------------------------------------------------------------
${message.message}
------------------------------------------------------------------

Received: ${new Date().toISOString()}
Client IP: ${message.clientIp}
`;

  return dispatchOwnerNotification({
    subject,
    textContent,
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
