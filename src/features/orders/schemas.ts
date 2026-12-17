import { z } from "zod";

// Accepts 0712..., 712..., 254712... and +254712..., and returns 254712...
export const kenyanPhoneSchema = z
  .string()
  .transform((value) =>
    value.replace(/[\s-]/g, "").replace(/^(?:\+?254|0)?(?=[17]\d{8}$)/, "254"),
  )
  .pipe(
    z.string().regex(/^254[17]\d{8}$/, "Enter a valid Kenyan phone number."),
  );

export const checkoutSchema = z
  .object({
    customerName: z.string().trim().min(2, "Enter your full name."),
    customerPhone: kenyanPhoneSchema,
    deliveryMethod: z.enum(["farm_pickup", "courier"]),
    deliveryTown: z.string().trim().max(200).optional(),
    deliveryNotes: z.string().trim().max(500).optional(),
    items: z
      .array(
        z.object({
          productId: z.uuid(),
          quantity: z.number().int().positive(),
        }),
      )
      .min(1, "Your crate is empty.")
      .max(50),
  })
  .refine(
    (data) => data.deliveryMethod === "farm_pickup" || !!data.deliveryTown,
    { path: ["deliveryTown"], message: "Tell us where to deliver." },
  );

export type CheckoutInput = z.infer<typeof checkoutSchema>;
