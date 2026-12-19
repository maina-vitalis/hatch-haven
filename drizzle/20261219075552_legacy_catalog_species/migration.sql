ALTER TYPE "species" ADD VALUE 'parrot';--> statement-breakpoint
ALTER TYPE "species" ADD VALUE 'turkey';--> statement-breakpoint
ALTER TYPE "species" ADD VALUE 'guinea_fowl';--> statement-breakpoint
ALTER TYPE "species" ADD VALUE 'crane';--> statement-breakpoint
ALTER TABLE "bird_details" ALTER COLUMN "hatched_on" DROP NOT NULL;