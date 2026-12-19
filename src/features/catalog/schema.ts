import { z } from "zod";

// A whole number of shillings. Anything else (empty box, "abc", -5) is ignored.
const price = z.coerce.number().int().positive().optional().catch(undefined);

export const catalogFilterSchema = z.object({
  category: z.enum(["bird", "hatching_egg", "supply"]).catch("bird"),
  species: z
    .enum([
      "pigeon",
      "peafowl",
      "pheasant",
      "poultry",
      "waterfowl",
      "parrot",
      "turkey",
      "guinea_fowl",
      "crane",
    ])
    .optional()
    .catch(undefined),
  sex: z
    .enum(["male", "female", "bonded_pair", "unsexed"])
    .optional()
    .catch(undefined),
  q: z
    .string()
    .trim()
    .max(60)
    .transform((value) => value || undefined)
    .optional()
    .catch(undefined),
  page: z.coerce.number().int().min(1).max(1000).catch(1),
  sort: z.enum(["newest", "price_asc", "price_desc"]).catch("newest"),
  minPrice: price,
  maxPrice: price,
});

export type CatalogFilters = z.infer<typeof catalogFilterSchema>;
