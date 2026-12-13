import type { NextApiRequest, NextApiResponse } from "next";
import { CONTACT } from "../../lib/contact";
import {
  buildNotificationFromAddress,
  deliverNotificationEmail,
  getNotificationRecipient,
} from "../../lib/email/deliver";
import { landingSourceUrl } from "../../lib/openai/conversions";
import { parseQuoteLead, quoteLeadMessage } from "../../lib/quoteEstimate";
import {
  InMemoryFixedWindowRateLimiter,
  getClientIp,
} from "../../lib/rate-limit";

type ApiResponse =
  | { ok: true; delivered: boolean }
  | { ok: false; error: "invalid" | "rate_limited" | "delivery_failed" };

const ipRateLimiter = new InMemoryFixedWindowRateLimiter(8, 60_000);

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "invalid" });
  }

  if (!ipRateLimiter.allow(getClientIp(req))) {
    return res.status(429).json({ ok: false, error: "rate_limited" });
  }

  const body = (req.body ?? {}) as {
    name?: unknown;
    company?: unknown;
    phone?: unknown;
    email?: unknown;
    problem?: unknown;
    note?: unknown;
    volume?: unknown;
    headcount?: unknown;
    deployment?: unknown;
    budget?: unknown;
    sourceUrl?: unknown;
    website?: unknown;
  };

  if (typeof body.website === "string" && body.website.trim()) {
    return res.status(200).json({ ok: true, delivered: true });
  }

  const lead = parseQuoteLead(body);
  const sourceUrl = landingSourceUrl(body.sourceUrl);
  if (!lead || !sourceUrl) {
    return res.status(400).json({ ok: false, error: "invalid" });
  }

  const message = quoteLeadMessage(lead, sourceUrl);
  try {
    await deliverNotificationEmail({
      to: getNotificationRecipient(),
      from: buildNotificationFromAddress(),
      replyTo: message.replyTo || CONTACT.email,
      subject: message.subject,
      text: message.text,
    });
  } catch (error) {
    const text = error instanceof Error ? error.message : "";
    if (process.env.NODE_ENV !== "production" && text.includes("not configured")) {
      console.info("[quote-estimate] Email is not configured in this environment.");
      return res.status(200).json({ ok: true, delivered: false });
    }
    console.error("[quote-estimate] Email delivery failed.", error);
    return res.status(502).json({ ok: false, error: "delivery_failed" });
  }

  return res.status(200).json({ ok: true, delivered: true });
}
