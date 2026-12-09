import "server-only";

/** True when a submission destination is configured (server-side env only). */
export function isEnquiryConfigured() {
  return Boolean(process.env.ENQUIRY_WEBHOOK_URL);
}
