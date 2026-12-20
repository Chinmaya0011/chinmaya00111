/**
 * Server-only helper returning owner direct contact channels strictly from environment variables.
 * NEVER import this module into Client Components ("use client").
 */
export function getProtectedContactDetails() {
  const email = (
    process.env.OWNER_CONTACT_EMAIL ||
    process.env.GMAIL_USER ||
    ""
  ).trim();

  const rawWhatsapp = (process.env.OWNER_WHATSAPP_NUMBER || "").replace(/\D+/g, "");
  const phoneDisplay = (
    process.env.OWNER_PHONE_DISPLAY ||
    (rawWhatsapp ? `+${rawWhatsapp}` : "")
  ).trim();

  const whatsappUrl = rawWhatsapp
    ? `https://wa.me/${rawWhatsapp}?text=${encodeURIComponent(
        "Hello Chinmaya, I verified my email on your portfolio and would like to connect."
      )}`
    : null;

  return {
    email: email || null,
    phone: phoneDisplay || null,
    whatsappUrl,
  };
}
