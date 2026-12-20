import {
  check,
  index,
  integer,
  jsonb,
  pgEnum,
  pgSequence,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { user } from "./auth";
import { sql } from "drizzle-orm";
import { products } from "./catalog";

export const orderStatus = pgEnum("order_status", [
  "pending_payment",
  "paid",
  "preparing",
  "dispatched",
  "completed",
  "cancelled",
]);

export const deliveryMethod = pgEnum("delivery_method", [
  "farm_pickup",
  "courier",
]);

export const paymentStatus = pgEnum("payment_status", [
  "pending",
  "success",
  "failed",
]);

export const orderNumberSeq = pgSequence("order_number_seq");

export const orders = pgTable(
  "orders",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderNumber: text("order_number").notNull().unique(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id),
    customerName: text("customer_name").notNull(),
    customerPhone: text("customer_phone").notNull(),
    deliveryMethod: deliveryMethod("delivery_method").notNull(),
    deliveryTown: text("delivery_town"),
    deliveryNotes: text("delivery_notes"),
    subtotalKes: integer("subtotal_kes").notNull(),
    shippingKes: integer("shipping_kes").notNull(),
    totalKes: integer("total_kes").notNull(),
    status: orderStatus("status").default("pending_payment").notNull(),
    reservedUntil: timestamp("reserved_until", {
      withTimezone: true,
    }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("orders_user_id_idx").on(table.userId),
    index("orders_status_idx").on(table.status),
    check(
      "orders_total_matches",
      sql`${table.totalKes} = ${table.subtotalKes} + ${table.shippingKes}`,
    ),
  ],
);

export const orderItems = pgTable(
  "order_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id),
    productName: text("product_name").notNull(),
    quantity: integer("quantity").notNull(),
    unitPriceKes: integer("unit_price_kes").notNull(),
  },
  (table) => [
    index("order_items_order_id_idx").on(table.orderId),
    check("order_items_quantity_positive", sql`${table.quantity} > 0`),
  ],
);

export const payments = pgTable(
  "payments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id),
    phoneNumber: text("phone_number").notNull(),
    amountKes: integer("amount_kes").notNull(),
    status: paymentStatus("status").default("pending").notNull(),
    checkoutRequestId: text("checkout_request_id").unique(),
    merchantRequestId: text("merchant_request_id"),
    mpesaReceiptNumber: text("mpesa_receipt_number").unique(),
    reference: text("reference").unique(),
    accessCode: text("access_code"),
    channel: text("channel"),
    resultDesc: text("result_desc"),
    rawCallback: jsonb("raw_callback"),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("payments_order_id_idx").on(table.orderId)],
);
