import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";

const BASE_URL = "https://api.paystack.co";

const initializeSchema = z.object({
  status: z.literal(true),
  data: z.object({
    access_code: z.string().min(1),
    reference: z.string().min(1),
  }),
});

export const transactionSchema = z.object({
  status: z.string(),
  reference: z.string(),
  amount: z.number(),
  currency: z.string(),
  channel: z.string().nullish(),
  gateway_response: z.string().nullish(),
});

export type Transaction = z.infer<typeof transactionSchema>;

const verifySchema = z.object({ status: z.boolean(), data: transactionSchema });

function secretKey() {
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key) throw new Error("PAYSTACK_SECRET_KEY is missing from .env");
  return key;
}

async function paystack(path: string, init?: RequestInit) {
  return fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${secretKey()}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
}

// Paystack counts money in the smallest unit, so KES 100 is sent as 10000.
export const toSubunits = (kes: number) => kes * 100;

export async function initializeTransaction(input: {
  email: string;
  amountKes: number;
  reference: string;
  metadata: Record<string, string>;
}) {
  const response = await paystack("/transaction/initialize", {
    method: "POST",
    body: JSON.stringify({
      email: input.email,
      amount: toSubunits(input.amountKes),
      currency: "KES",
      reference: input.reference,
      metadata: input.metadata,
    }),
  });

  const body = await response.text();

  if (!response.ok) {
    throw new Error(`Paystack initialize failed (${response.status}): ${body}`);
  }

  return initializeSchema.parse(JSON.parse(body)).data;
}

// Returns null when Paystack has never seen the reference.
export async function verifyTransaction(reference: string) {
  const response = await paystack(
    `/transaction/verify/${encodeURIComponent(reference)}`,
  );

  if (response.status === 404) return null;

  const body = await response.text();

  if (!response.ok) {
    throw new Error(`Paystack verify failed (${response.status}): ${body}`);
  }

  return verifySchema.parse(JSON.parse(body)).data;
}

// Paystack signs every webhook with the secret key (HMAC SHA512).
export function isValidSignature(rawBody: string, signature: string | null) {
  if (!signature) return false;

  const expected = createHmac("sha512", secretKey()).update(rawBody).digest();
  const received = Buffer.from(signature, "hex");

  return received.length === expected.length && timingSafeEqual(received, expected);
}
