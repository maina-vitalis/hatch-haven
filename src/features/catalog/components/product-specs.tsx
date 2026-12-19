import { formatAge, formatDate } from "@/lib/format";

import type { CatalogProduct } from "../queries";
import { sexLabels } from "@/features/catalog/labels";

export function ProductSpecs({ product }: { product: CatalogProduct }) {
  const { birdDetails: bird, hatchingEggBatch: eggs } = product;
  const specs: [label: string, value: string][] = [];

  if (bird) {
    specs.push(
      ["Breed", bird.breed],
      ["Sex", sexLabels[bird.sex]],
      ["Hatch Date", bird.hatchedOn ? formatDate(bird.hatchedOn) : "Ask us"],
      ["Age", formatAge(bird.hatchedOn)],
      ["Vaccination", bird.vaccinationNotes ?? "Ask us for records"],
    );
  }

  if (eggs) {
    specs.push(
      ["Breed", eggs.breed],
      ["Collected", formatDate(eggs.collectedAt)],
      ["Incubation", `${eggs.incubationPeriodDays} days`],
      ["Fertility Guarantee", `${eggs.fertilityGuaranteeDays} days`],
      ["Minimum Order", `${eggs.minOrderEggs} eggs`],
    );
  }

  if (!bird) specs.push(["In Stock", String(product.stockQty)]);

  return (
    <dl className="divide-y border-y">
      {specs.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-6 py-3">
          <dt className="type-body-md text-muted-foreground">{label}</dt>
          <dd className="type-label-lg text-right">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
