import legacy from "./data/legacy-products.json";
import { db } from "./index";
import { birdDetails, products } from "./schema";

type LegacyProduct = {
  sku: string;
  slug: string;
  name: string;
  description: string;
  priceKes: number;
  stockQty: number;
  species: (typeof birdDetails.$inferInsert)["species"];
  breed: string;
  sex: (typeof birdDetails.$inferInsert)["sex"];
};

// Imports the old hatchhavenacres.com catalog. Products go in unpublished with
// no photos so the owner can review them in admin. Safe to re-run: products
// that already exist (by SKU or slug) are left alone.
async function importLegacy() {
  let added = 0;

  for (const item of legacy as LegacyProduct[]) {
    await db.transaction(async (tx) => {
      const [created] = await tx
        .insert(products)
        .values({
          sku: item.sku,
          slug: item.slug,
          name: item.name,
          description: item.description,
          category: "bird",
          priceKes: item.priceKes,
          stockQty: item.stockQty,
          isPublished: false,
        })
        .onConflictDoNothing()
        .returning({ id: products.id });

      if (!created) {
        console.log(`Skipped ${item.slug} (already exists)`);
        return;
      }

      await tx.insert(birdDetails).values({
        productId: created.id,
        species: item.species,
        breed: item.breed,
        sex: item.sex,
      });

      added += 1;
      console.log(`Added ${item.slug}`);
    });
  }

  console.log(`Done. ${added} added, ${legacy.length - added} skipped.`);
}

importLegacy()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
