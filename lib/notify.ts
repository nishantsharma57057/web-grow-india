import type { Inquiry } from "./db";

export function formatInquirySummary(inquiry: Inquiry): string {
  return [
    `New website inquiry · ${inquiry.id}`,
    `Name: ${inquiry.name}${inquiry.businessName ? ` (${inquiry.businessName})` : ""}`,
    `Phone: ${inquiry.phone}`,
    `Email: ${inquiry.email}`,
    `Category: ${inquiry.category}`,
    `Website type: ${inquiry.websiteType}`,
    `Package: ${inquiry.packageInterest}`,
    inquiry.features ? `Features: ${inquiry.features}` : null,
    inquiry.message ? `Message: ${inquiry.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * Sends the inquiry to the administrator's webhook when one is configured
 * (Slack, Google Chat, Discord, Make, n8n, or your own endpoint).
 * Returns true only when the webhook accepted the notification.
 */
export async function notifyAdmin(inquiry: Inquiry): Promise<boolean> {
  console.info(`[inquiry] saved ${inquiry.id} · ${formatInquirySummary(inquiry)}`);

  const webhook = process.env.ADMIN_NOTIFY_WEBHOOK?.trim();
  if (!webhook) return false;

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        text: formatInquirySummary(inquiry),
        inquiry,
      }),
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) {
      console.error(
        `[inquiry] notification webhook responded ${response.status} for ${inquiry.id}`,
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error(
      `[inquiry] notification failed for ${inquiry.id}:`,
      error instanceof Error ? error.message : error,
    );
    return false;
  }
}
