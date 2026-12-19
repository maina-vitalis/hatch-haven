"use server";

import { requireUser } from "@/features/auth/guard";
import { CheckoutError, placeOrder } from "./place-order";
import { checkoutSchema, type CheckoutInput } from "./schemas";
import { getMyOrder } from "./queries";
import { startPaymentOrder } from "../payment/start-payment";
import { verifyTransaction } from "../payment/paystack";
import { recordTransaction } from "../payment/record-result";

// `accessCode` opens the Paystack payment window.
type Result = { orderNumber: string; accessCode?: string } | { error: string };

async function submitOrder(
  user: { id: string; email: string },
  input: CheckoutInput,
): Promise<Result> {
  let order;

  try {
    order = await placeOrder(user.id, input);
  } catch (error) {
    if (error instanceof CheckoutError) return { error: error.message };
    console.error("submitOrder failed", error);

    return { error: "We could not place your order. Please try again." };
  }

  // The order is already saved, so a payment problem must not lose it.
  let accessCode: string | undefined;

  try {
    accessCode = await startPaymentOrder({ ...order, email: user.email });
  } catch (error) {
    console.error("startPayment failed", error);
  }

  return { orderNumber: order.orderNumber, accessCode };
}

export async function createOrder(input: unknown): Promise<Result> {
  const user = await requireUser();
  const result = checkoutSchema.safeParse(input);

  if (!result.success) {
    return { error: "Please check your details and try again." };
  }

  return submitOrder(user, result.data);
}

export async function retryOrder(orderNumber: unknown): Promise<Result> {
  const user = await requireUser();
  const order =
    typeof orderNumber === "string" ? await getMyOrder(orderNumber) : undefined;

  if (
    !order ||
    order.status !== "cancelled" ||
    order.payments[0]?.status === "success"
  ) {
    return { error: "This order cannot be paid again." };
  }

  return submitOrder(user, {
    customerName: order.customerName,
    customerPhone: order.customerPhone,
    deliveryMethod: order.deliveryMethod,
    deliveryTown: order.deliveryTown ?? undefined,
    deliveryNotes: order.deliveryNotes ?? undefined,
    items: order.items.map(({ productId, quantity }) => ({
      productId,
      quantity,
    })),
  });
}

// Runs when the Paystack window says the payment worked. It asks Paystack
// directly, so the order is marked paid even before the webhook arrives.
export async function confirmPayment(orderNumber: unknown) {
  await requireUser();
  const order =
    typeof orderNumber === "string" ? await getMyOrder(orderNumber) : undefined;
  const reference = order?.payments[0]?.reference;

  if (!reference) return;

  try {
    await recordTransaction(reference, await verifyTransaction(reference));
  } catch (error) {
    console.error("confirmPayment failed", error);
  }
}
