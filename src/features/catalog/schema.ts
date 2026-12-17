import { z } from "zod";

export const catalogFilterSchema = z.object({
  category: z.enum(["bird", "hatching_egg", "supply"]).catch("bird"),
  species: z
    .enum(["pigeon", "peafowl", "pheasant", "poultry", "waterfowl"])
    .optional()
    .catch(undefined),
  sort: z.enum(["newest", "price_asc", "price_desc"]).catch("newest"),
});

export type CatalogFilters = z.infer<typeof catalogFilterSchema>;
