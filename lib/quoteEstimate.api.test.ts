import { beforeEach, describe, expect, it, vi } from "vitest";
import type { NextApiRequest, NextApiResponse } from "next";

const { deliverNotificationEmail } = vi.hoisted(() => ({
  deliverNotificationEmail: vi.fn(async () => undefined),
}));

vi.mock("./email/deliver", () => ({
  deliverNotificationEmail,
  buildNotificationFromAddress: () => "Frasma <onboarding@resend.dev>",
  getNotificationRecipient: () => "francemazzi@gmail.com",
}));

import handler from "../pages/api/quote-estimate";

function createResponse() {
  const state: { status?: number; body?: unknown } = {};
  const response = {
    setHeader: vi.fn(),
    status: vi.fn((status: number) => {
      state.status = status;
      return response;
    }),
    json: vi.fn((body: unknown) => {
      state.body = body;
      return response;
    }),
  } as unknown as NextApiResponse;
  return { response, state };
}

function createRequest(body: unknown): NextApiRequest {
  return {
    method: "POST",
    body,
    headers: { "x-forwarded-for": "203.0.113.10" },
    socket: {},
  } as unknown as NextApiRequest;
}

const lead = {
  name: "Anna",
  company: "Officina Bianchi",
  phone: "3331112233",
  problem: "ddt",
  volume: "low",
  headcount: "to30",
  deployment: "cloud",
  budget: "band3",
  sourceUrl: "http://localhost:3091/lp/ordini-ddt",
  website: "",
};

describe("quote estimate API", () => {
  beforeEach(() => {
    deliverNotificationEmail.mockReset();
    deliverNotificationEmail.mockResolvedValue(undefined);
  });

  it("emails the band and returns delivered", async () => {
    const { response, state } = createResponse();
    await handler(createRequest(lead), response);
    expect(state.status).toBe(200);
    expect(state.body).toEqual({ ok: true, delivered: true });
    expect(deliverNotificationEmail).toHaveBeenCalledOnce();
    const [message] = deliverNotificationEmail.mock.calls[0] as unknown as [
      { text: string },
    ];
    expect(message.text).toContain("3.000–7.000 €");
  });

  it("drops a honeypot submission without sending mail", async () => {
    const { response, state } = createResponse();
    await handler(createRequest({ ...lead, website: "https://spam.test" }), response);
    expect(state.body).toEqual({ ok: true, delivered: true });
    expect(deliverNotificationEmail).not.toHaveBeenCalled();
  });

  it("rejects a priced lead without a phone", async () => {
    const { response, state } = createResponse();
    await handler(createRequest({ ...lead, phone: "" }), response);
    expect(state.status).toBe(400);
    expect(deliverNotificationEmail).not.toHaveBeenCalled();
  });
});
