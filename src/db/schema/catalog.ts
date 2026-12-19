import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  date,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const productCategory = pgEnum("product_category", [
  "bird",
  "hatching_egg",
  "supply",
]);

export const species = pgEnum("species", [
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

export const birdSex = pgEnum("bird_sex", [
  "male",
  "female",
  "bonded_pair",
  "unsexed",
]);

export const products = pgTable(
  "products",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    sku: text("sku").notNull().unique(),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    description: text("description").notNull(),
    category: productCategory("category").notNull(),
    priceKes: integer("price_kes").notNull(),
    stockQty: integer("stock_qty").default(0).notNull(),
    images: jsonb("images").$type<string[]>().default([]).notNull(),
    isPublished: boolean("is_published").default(false).notNull(),
    // Chosen in admin to appear on the home page.
    isFeatured: boolean("is_featured").default(false).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    check("products_price_positive", sql`${table.priceKes} > 0`),
    check("products_stock_not_negative", sql`${table.stockQty} >= 0`),
  ],
);

export const birdDetails = pgTable("bird_details", {
  productId: uuid("product_id")
    .primaryKey()
    .references(() => products.id, { onDelete: "cascade" }),
  species: species("species").notNull(),
  breed: text("breed").notNull(),
  sex: birdSex("sex").notNull(),
  hatchedOn: date("hatched_on"),
  ringNumber: text("ring_number").unique(),
  vaccinationNotes: text("vaccination_notes"),
});

export const hatchingEggBatches = pgTable(
  "hatching_egg_batches",
  {
    productId: uuid("product_id")
      .primaryKey()
      .references(() => products.id, { onDelete: "cascade" }),
    species: species("species").notNull(),
    breed: text("breed").notNull(),
    collectedAt: timestamp("collected_at", { withTimezone: true }).notNull(),
    fertilityGuaranteeDays: integer("fertility_guarantee_days")
      .default(7)
      .notNull(),
    incubationPeriodDays: integer("incubation_period_days").notNull(),
    minOrderEggs: integer("min_order_eggs").default(6).notNull(),
  },
  (table) => [
    check(
      "hatching_egg_batches_min_order_positive",
      sql`${table.minOrderEggs} > 0`,
    ),
  ],
);
