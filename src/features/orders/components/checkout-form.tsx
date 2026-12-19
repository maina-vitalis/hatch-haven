"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getSubtotal, useCart } from "@/features/cart/store";
import { formatKes } from "@/lib/format";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

import { openPaystack } from "@/features/payment/open-paystack";

import { confirmPayment, createOrder } from "../actions";
import { checkoutSchema } from "../schemas";
import Image from "next/image";
import { BirdIcon } from "lucide-react";

type Errors = {
  customerName?: string[];
  customerPhone?: string[];
  deliveryTown?: string[];
  form?: string;
};

const deliveryOptions = [
  { value: "farm_pickup", label: `Farm Pickup in ${site.town}`, price: "Free" },
  {
    value: "courier",
    label: "Countrywide Delivery",
    price: "Agreed by phone",
  },
] as const;

export function CheckoutForm({ name }: { name: string }) {
  const router = useRouter();
  const items = useCart((state) => state.items);
  const clear = useCart((state) => state.clear);
  const [method, setMethod] = useState<"farm_pickup" | "courier">(
    "farm_pickup",
  );
  const [errors, setErrors] = useState<Errors>({});
  const [pending, startTransition] = useTransition();

  const subtotal = getSubtotal(items);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = checkoutSchema.safeParse({
      ...Object.fromEntries(new FormData(event.currentTarget)),
      items: items.map(({ productId, quantity }) => ({ productId, quantity })),
    });

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});

    startTransition(async () => {
      const response = await createOrder(result.data);

      if ("error" in response) {
        setErrors({ form: response.error });
        return;
      }

      const { orderNumber, accessCode } = response;

      function goToOrder() {
        router.push(`/orders/${orderNumber}`);
        clear();
      }

      if (!accessCode) return goToOrder();

      // The crate is cleared only after the window closes, so the page
      // behind it does not flip to "your crate is empty".
      await openPaystack(accessCode, {
        onSuccess: async () => {
          await confirmPayment(orderNumber);
          goToOrder();
        },
        onCancel: goToOrder,
      });
    });
  }

  if (items.length === 0 && !pending) {
    return (
      <p className="type-body-lg text-muted-foreground">
        Your crate is empty. Add something from the catalog first.
      </p>
    );
  }

  return (
    <form
      method="post"
      noValidate
      onSubmit={handleSubmit}
      className="grid items-start gap-8 lg:grid-cols-3"
    >
      <FieldGroup className="border bg-card p-6 lg:col-span-2">
        <Field data-invalid={!!errors.customerName}>
          <FieldLabel htmlFor="customerName">Full Name</FieldLabel>
          <Input
            id="customerName"
            name="customerName"
            defaultValue={name}
            autoComplete="name"
            aria-invalid={!!errors.customerName}
            className="h-10"
          />
          <FieldError>{errors.customerName?.[0]}</FieldError>
        </Field>

        <Field data-invalid={!!errors.customerPhone}>
          <FieldLabel htmlFor="customerPhone">Phone Number</FieldLabel>
          <Input
            id="customerPhone"
            name="customerPhone"
            type="tel"
            autoComplete="tel"
            placeholder="0712 345 678"
            aria-invalid={!!errors.customerPhone}
            className="h-10"
          />
          <FieldError>{errors.customerPhone?.[0]}</FieldError>
        </Field>

        <fieldset className="flex flex-col gap-2">
          <legend className="type-label-lg mb-2">How to Receive It</legend>
          {deliveryOptions.map((option) => (
            <label
              key={option.value}
              className="type-body-md flex cursor-pointer items-center gap-3 border p-3 has-checked:border-primary"
            >
              <input
                type="radio"
                name="deliveryMethod"
                value={option.value}
                checked={method === option.value}
                onChange={() => setMethod(option.value)}
                className="accent-primary"
              />
              {option.label}
              <span className="type-mono-sm ml-auto">{option.price}</span>
            </label>
          ))}
        </fieldset>

        {method === "courier" && (
          <Field data-invalid={!!errors.deliveryTown}>
            <FieldLabel htmlFor="deliveryTown">Town and Area</FieldLabel>
            <Input
              id="deliveryTown"
              name="deliveryTown"
              placeholder="Nakuru, Milimani"
              aria-invalid={!!errors.deliveryTown}
              className="h-10"
            />
            <FieldError>{errors.deliveryTown?.[0]}</FieldError>
            <p className="type-body-sm text-muted-foreground">
              We will call you to agree the delivery price and date.
            </p>
          </Field>
        )}

        <Field>
          <FieldLabel htmlFor="deliveryNotes">Notes (Optional)</FieldLabel>
          <Textarea id="deliveryNotes" name="deliveryNotes" maxLength={500} />
        </Field>
      </FieldGroup>

      <aside className="flex flex-col gap-4 border bg-card p-6">
        <div
          className={cn(
            "-mx-6 -mt-6 grid gap-px border-b bg-border",
            items.length > 1 && "grid-cols-2",
          )}
        >
          {items.map((item) => (
            <div
              key={item.productId}
              className="relative flex aspect-video items-center justify-center overflow-hidden bg-muted"
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <BirdIcon className="size-12 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
        <h2 className="type-title-lg">Your Order</h2>
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li
              key={item.productId}
              className="type-body-md flex justify-between gap-4"
            >
              <span>
                {item.quantity} × {item.name}
              </span>
              <span className="type-mono-sm whitespace-nowrap">
                {formatKes(item.priceKes * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="type-body-md flex justify-between border-t pt-4">
          <span>Delivery</span>
          <span className="type-mono-sm">
            {method === "courier" ? "Agreed by phone" : "Free"}
          </span>
        </div>
        <div className="type-title-md flex justify-between">
          <span>Total</span>
          <span className="font-mono tabular-nums">{formatKes(subtotal)}</span>
        </div>
        <FieldError>{errors.form}</FieldError>
        <div className="type-body-sm border bg-muted p-3 text-muted-foreground">
          <p>
            When you tap the button, a secure Paystack window opens for{" "}
            <strong className="text-foreground">{formatKes(subtotal)}</strong>.
            Pay with M-Pesa or your card.
          </p>
          {method === "courier" && (
            <p className="mt-2">
              This pays for your items only. We will call you to agree the
              delivery price.
            </p>
          )}
        </div>
        <Button type="submit" className="h-11 w-full" disabled={pending}>
          {pending
            ? "Starting Payment…"
            : `Pay ${formatKes(subtotal)}`}
        </Button>
      </aside>
    </form>
  );
}
