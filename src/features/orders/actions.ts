"use server";

import { requireUser } from "@/features/auth/guard";
import { CheckoutError, placeOrder } from "./place-order";
import { checkoutSchema, type CheckoutInput } from "./schemas";
import { getMyOrder } from "./queries";
import { startPaymentOrder } from "../payment/start-payment";

type Result = { orderNumber: string } | { error: string };

async function submitOrder(
  userId: string,
  input: CheckoutInput,
): Promise<Result> {
  let order;

  try {
    order = await placeOrder(userId, input);
  } catch (error) {
    if (error instanceof CheckoutError) return { error: error.message };
    console.error("submitOrder failed", error);

    return { error: "We could not place your order. Please try again." };
  }

  // The order is already saved, so a payment problem must not lose it.
  try {
    await startPaymentOrder(order);
  } catch (error) {
    console.error("startPayment failed", error);
  }

  return { orderNumber: order.orderNumber };
}

export async function createOrder(input: unknown): Promise<Result> {
  const user = await requireUser();
  const result = checkoutSchema.safeParse(input);

  if (!result.success) {
    return { error: "Please check your details and try again." };
  }

  return submitOrder(user.id, result.data);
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

  return submitOrder(user.id, {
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
