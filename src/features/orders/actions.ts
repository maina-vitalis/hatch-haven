"use server";

import { requireUser } from "@/features/auth/guard";
import { CheckoutError, placeOrder } from "./place-order";
import { checkoutSchema } from "./schemas";
import { startPaymentOrder } from "../payment/start-payment";

type Result = { orderNumber: string } | { error: string };

export async function createOrder(input: unknown): Promise<Result> {
  const user = await requireUser();
  const result = checkoutSchema.safeParse(input);

  if (!result.success) {
    return { error: "Please check your details and try again." };
  }

  let order;

  try {
    order = await placeOrder(user.id, result.data);
  } catch (error) {
    if (error instanceof CheckoutError) return { error: error.message };
    console.error("createOrder failed", error);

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
