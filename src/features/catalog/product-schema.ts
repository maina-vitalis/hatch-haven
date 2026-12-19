import { toPlainText } from "@/lib/rich-text";
import { z } from "zod";

const requiredText = z.string().trim().min(1, "Fill this in.").max(200);
const optionalText = z
  .string()
  .trim()
  .max(1000)
  .transform((value) => value || null);
const speciesSchema = z.enum([
  "pigeon",
  "peafowl",
  "pheasant",
  "poultry",
  "waterfowl",
  "parrot",
  "turkey",
  "guinea_fowl",
  "crane",
]);

const wholeNumber = (min: number) =>
  z.coerce
    .number("Enter a number.")
    .int("Use a whole number.")
    .min(min, `Enter ${min} or more.`)
    .max(10_000_000, "That number is too big.");

const base = z.object({
  name: requiredText,
  sku: requiredText.toUpperCase(),
  description: z
    .string()
    .max(20_000, "The description is too long.")
    .refine((html) => toPlainText(html).length > 0, "Fill this in."),
  priceKes: wholeNumber(1),
  stockQty: wholeNumber(0),
  images: z.array(z.string()).max(6, "Use up to 6 photos."),
  isPublished: z.boolean(),
  isFeatured: z.boolean(),
});

export const productSchema = z.discriminatedUnion("category", [
  base.extend({
    category: z.literal("bird"),
    species: speciesSchema,
    breed: requiredText,
    sex: z.enum(["male", "female", "bonded_pair", "unsexed"]),
    hatchedOn: z
      .union([z.iso.date("Choose a date."), z.literal("")])
      .transform((value) => value || null),
    ringNumber: optionalText,
    vaccinationNotes: optionalText,
  }),
  base.extend({
    category: z.literal("hatching_egg"),
    species: speciesSchema,
    breed: requiredText,
    collectedOn: z.iso.date("Choose a date."),
    minOrderEggs: wholeNumber(1),
    incubationPeriodDays: wholeNumber(1),
    fertilityGuaranteeDays: wholeNumber(0),
  }),
  base.extend({ category: z.literal("supply") }),
]);

export type ProductInput = z.infer<typeof productSchema>;
