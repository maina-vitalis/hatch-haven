import { db } from "./index";
import { birdDetails, hatchingEggBatches, products } from "./schema";

type NewProduct = typeof products.$inferInsert;
type NewBird = Omit<typeof birdDetails.$inferInsert, "productId">;
type NewEggBatch = Omit<typeof hatchingEggBatches.$inferInsert, "productId">;

type SeedItem = {
  product: NewProduct;
  bird?: NewBird;
  eggs?: NewEggBatch;
};

const items: SeedItem[] = [
  {
    product: {
      sku: "HH-BRD-001",
      slug: "black-white-jacobin-pigeon",
      name: "Black & White Jacobin Pigeon",
      description:
        "Calm, loft-tame cock with a symmetrical feather hood and clean white flights.",
      category: "bird",
      priceKes: 18500,
      stockQty: 1,
      isPublished: true,
    },
    bird: {
      species: "pigeon",
      breed: "Jacobin",
      sex: "male",
      hatchedOn: "2025-10-14",
      ringNumber: "HH-JAC-014",
      vaccinationNotes: "PMV-1 and Newcastle vaccinated. Dewormed.",
    },
  },
  {
    product: {
      sku: "HH-BRD-002",
      slug: "indian-blue-peafowl",
      name: "Indian Blue Peafowl",
      description: "Young peacock with strong colour and a calm temperament.",
      category: "bird",
      priceKes: 65000,
      stockQty: 1,
      isPublished: true,
    },
    bird: {
      species: "peafowl",
      breed: "Indian Blue",
      sex: "male",
      hatchedOn: "2025-02-10",
      ringNumber: "HH-PEA-008",
      vaccinationNotes: "Newcastle vaccinated. Dewormed.",
    },
  },
  {
    product: {
      sku: "HH-BRD-003",
      slug: "white-buff-silkie-pair",
      name: "White & Buff Silkie Pair",
      description: "Bonded pair of gentle Silkies, good for a family garden.",
      category: "bird",
      priceKes: 12800,
      stockQty: 1,
      isPublished: true,
    },
    bird: {
      species: "poultry",
      breed: "Silkie",
      sex: "bonded_pair",
      hatchedOn: "2026-01-12",
      ringNumber: "HH-SLK-019",
    },
  },
  {
    product: {
      sku: "HH-EGG-001",
      slug: "silkie-hatching-eggs",
      name: "Silkie Hatching Eggs",
      description: "Fertile Silkie eggs, priced per egg.",
      category: "hatching_egg",
      priceKes: 250,
      stockQty: 48,
      isPublished: true,
    },
    eggs: {
      species: "poultry",
      breed: "Silkie",
      collectedAt: new Date("2026-12-15T08:00:00+03:00"),
      incubationPeriodDays: 21,
    },
  },
  {
    product: {
      sku: "HH-SUP-001",
      slug: "breeder-grain-mix-5kg",
      name: "Breeder Pigeon & Dove Grain Mix (5kg)",
      description: "The same grain blend we feed our own breeding birds.",
      category: "supply",
      priceKes: 3400,
      stockQty: 20,
      isPublished: true,
    },
  },
  {
    product: {
      sku: "HH-SUP-002",
      slug: "timber-transport-crate",
      name: "Ventilated Timber Transport Crate",
      description: "Two-bird crate for safe, airy travel.",
      category: "supply",
      priceKes: 4200,
      stockQty: 8,
      isPublished: true,
    },
  },
];

async function seed() {
  for (const { product, bird, eggs } of items) {
    await db.transaction(async (tx) => {
      const [created] = await tx
        .insert(products)
        .values(product)
        .onConflictDoNothing()
        .returning({ id: products.id });

      if (!created) {
        console.log(`Skipped ${product.sku} (already exists)`);
        return;
      }

      if (bird) {
        await tx.insert(birdDetails).values({ ...bird, productId: created.id });
      }

      if (eggs) {
        await tx
          .insert(hatchingEggBatches)
          .values({ ...eggs, productId: created.id });
      }

      console.log(`Added ${product.sku}`);
    });
  }
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
