import { z } from "zod";

import {
  isValidSignature,
  transactionSchema,
} from "@/features/payment/paystack";
import { recordTransaction } from "@/features/payment/record-result";

const eventSchema = z.object({
  event: z.string(),
  data: transactionSchema,
});

export async function POST(request: Request) {
  const body = await request.text();

  if (!isValidSignature(body, request.headers.get("x-paystack-signature"))) {
    return Response.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = eventSchema.safeParse(JSON.parse(body));

  // Other events are fine to ignore. Answer 200 so Paystack stops resending.
  if (event.success && event.data.event === "charge.success") {
    await recordTransaction(event.data.data.reference, event.data.data);
  }

  return Response.json({ received: true });
}
