"use server";

import { requireUser } from "@/features/auth/guard";
import { CheckoutError, placeOrder } from "./place-order";
import { checkoutSchema } from "./schemas";

type Result = { orderNumber: string } | { error: string };

export async function createOrder(input: unknown): Promise<Result> {
  const user = await requireUser();
  const result = checkoutSchema.safeParse(input);

  if (!result.success) {
    return { error: "Please check your details and try again." };
  }

  try {
    return { orderNumber: await placeOrder(user.id, result.data) };
  } catch (error) {
    if (error instanceof CheckoutError) return { error: error.message };
    console.error("createOrder failed", error);

    return { error: "We could not place your order. Please try again." };
  }
}
