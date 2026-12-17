CREATE TYPE "bird_sex" AS ENUM('male', 'female', 'bonded_pair', 'unsexed');--> statement-breakpoint
CREATE TYPE "product_category" AS ENUM('bird', 'hatching_egg', 'supply');--> statement-breakpoint
CREATE TYPE "species" AS ENUM('pigeon', 'peafowl', 'pheasant', 'poultry', 'waterfowl');--> statement-breakpoint
CREATE TABLE "bird_details" (
	"product_id" uuid PRIMARY KEY,
	"species" "species" NOT NULL,
	"breed" text NOT NULL,
	"sex" "bird_sex" NOT NULL,
	"hatched_on" date NOT NULL,
	"ring_number" text UNIQUE,
	"vaccination_notes" text
);
--> statement-breakpoint
CREATE TABLE "hatching_egg_batches" (
	"product_id" uuid PRIMARY KEY,
	"species" "species" NOT NULL,
	"breed" text NOT NULL,
	"collected_at" timestamp with time zone NOT NULL,
	"fertility_guarantee_days" integer DEFAULT 7 NOT NULL,
	"incubation_period_days" integer NOT NULL,
	"min_order_eggs" integer DEFAULT 6 NOT NULL,
	CONSTRAINT "hatching_egg_batches_min_order_positive" CHECK ("min_order_eggs" > 0)
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"sku" text NOT NULL UNIQUE,
	"slug" text NOT NULL UNIQUE,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"category" "product_category" NOT NULL,
	"price_kes" integer NOT NULL,
	"stock_qty" integer DEFAULT 0 NOT NULL,
	"images" jsonb DEFAULT '[]' NOT NULL,
	"is_published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "products_price_positive" CHECK ("price_kes" > 0),
	CONSTRAINT "products_stock_not_negative" CHECK ("stock_qty" >= 0)
);
--> statement-breakpoint
ALTER TABLE "bird_details" ADD CONSTRAINT "bird_details_product_id_products_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "hatching_egg_batches" ADD CONSTRAINT "hatching_egg_batches_product_id_products_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE;