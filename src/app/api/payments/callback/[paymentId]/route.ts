import { callbackSchema, recordResult } from "@/features/payment/record-result";
import { z } from "zod";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ paymentId: string }> },
) {
  const { paymentId } = await params;
  const body = callbackSchema.safeParse(await request.json().catch(() => null));

  if (!z.uuid().safeParse(paymentId).success || !body.success) {
    return Response.json({ error: "Invalid callback" }, { status: 400 });
  }

  await recordResult(paymentId, body.data);
  return Response.json({ ResultCode: 0, ResultDesc: "Accepted" });
}
