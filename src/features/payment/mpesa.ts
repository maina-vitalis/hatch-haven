import "server-only";

import { z } from "zod";

const tokenSchema = z.object({ access_token: z.string().min(1) });

const stkPushSchema = z.object({
  ResponseCode: z.literal("0"),
  MerchantRequestID: z.string().min(1),
  CheckoutRequestID: z.string().min(1),
});

const stkQuerySchema = z.object({
  ResultCode: z.coerce.number(),
  ResultDesc: z.string(),
});

function env(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is missing from .env`);
  return value;
}

async function readJson(response: Response, step: string) {
  const body = await response.text();
  if (!response.ok) {
    throw new Error(`M-Pesa ${step} failed (${response.status}): ${body}`);
  }
  return JSON.parse(body) as unknown;
}

export async function getAccessToken() {
  const credentials = Buffer.from(
    `${env("MPESA_CONSUMER_KEY")}:${env("MPESA_CONSUMER_SECRET")}`,
  ).toString("base64");

  const response = await fetch(
    `${env("MPESA_BASE_URL")}/oauth/v1/generate?grant_type=client_credentials`,
    {
      headers: { Authorization: `Basic ${credentials}` },
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    },
  );

  return tokenSchema.parse(await readJson(response, "sign-in")).access_token;
}

// Safaricom wants Kenyan time as YYYYMMDDHHmmss.
function getTimestamp() {
  return new Date()
    .toLocaleString("sv-SE", { timeZone: "Africa/Nairobi" })
    .replace(/\D/g, "");
}

export async function requestStkPush(input: {
  phone: string;
  amountKes: number;
  orderNumber: string;
  paymentId: string;
}) {
  const token = await getAccessToken();
  const shortcode = env("MPESA_SHORTCODE");
  const timestamp = getTimestamp();

  const response = await fetch(
    `${env("MPESA_BASE_URL")}/mpesa/stkpush/v1/processrequest`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: Buffer.from(
          `${shortcode}${env("MPESA_PASSKEY")}${timestamp}`,
        ).toString("base64"),
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: input.amountKes,
        PartyA: input.phone,
        PartyB: shortcode,
        PhoneNumber: input.phone,
        CallBackURL: `${env("MPESA_CALLBACK_URL")}/${input.paymentId}`,
        AccountReference: input.orderNumber,
        TransactionDesc: "Hatch Haven",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    },
  );

  const result = stkPushSchema.parse(await readJson(response, "STK push"));

  return {
    merchantRequestId: result.MerchantRequestID,
    checkoutRequestId: result.CheckoutRequestID,
  };
}

export async function queryStkPush(checkoutRequestId: string) {
  const token = await getAccessToken();
  const shortcode = env("MPESA_SHORTCODE");
  const timestamp = getTimestamp();

  const response = await fetch(
    `${env("MPESA_BASE_URL")}/mpesa/stkpushquery/v1/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: Buffer.from(
          `${shortcode}${env("MPESA_PASSKEY")}${timestamp}`,
        ).toString("base64"),
        Timestamp: timestamp,
        CheckoutRequestID: checkoutRequestId,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    },
  );

  return stkQuerySchema.parse(await readJson(response, "query"));
}
