import { FadeImage } from "@/components/fade-image";
import Link from "next/link";
import { ArrowRightIcon, EggIcon } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { getLatestEggBatches } from "@/features/catalog/queries";
import { formatDate, formatKes } from "@/lib/format";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export async function EggClutches() {
  const batches = await getLatestEggBatches();

  return (
    <section className="grid items-center gap-6 border bg-card p-6 shadow-sm lg:grid-cols-12 lg:p-8">
      <div className="flex flex-col gap-2 lg:col-span-7">
        <span className="type-label-md tracking-wider text-muted-foreground uppercase">
          Fresh Collection · {site.town}
        </span>
        <h2 className="type-headline-md">Fertile Hatching Egg Clutches</h2>
        <p className="type-body-md max-w-prose text-muted-foreground">
          Collected on our farm, candled before dispatch, and packed in
          foam-padded egg boxes for delivery across Kenya.
        </p>
        <Link
          href="/catalog?category=hatching_egg"
          className={cn(buttonVariants(), "mt-2 h-11 self-start")}
        >
          Explore Fertile Clutches
          <ArrowRightIcon />
        </Link>
      </div>

      {batches.length > 0 && (
        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          {batches.map((batch) => {
            const soldOut =
              batch.stockQty < (batch.hatchingEggBatch?.minOrderEggs ?? 1);

            return (
              <Link
                key={batch.id}
                href={`/catalog/${batch.slug}`}
                className="flex flex-col gap-1 border bg-muted/40 p-3 transition-colors hover:border-primary"
              >
                <div className="relative flex aspect-square items-center justify-center overflow-hidden border bg-muted">
                  {batch.images[0] ? (
                    <FadeImage
                      src={batch.images[0]}
                      alt={batch.name}
                      fill
                      sizes="(min-width: 1024px) 220px, 50vw"
                      className={cn("object-cover", soldOut && "grayscale")}
                    />
                  ) : (
                    <EggIcon className="size-10 text-muted-foreground" />
                  )}
                  {soldOut && (
                    <span className="type-label-md absolute top-1 left-1 bg-muted px-1.5 py-0.5 text-muted-foreground">
                      Sold Out
                    </span>
                  )}
                </div>
                <span className="type-title-md pt-1">{batch.name}</span>
                <span
                  className={cn(
                    "type-mono-sm",
                    soldOut && "text-muted-foreground line-through",
                  )}
                >
                  {formatKes(batch.priceKes)} / egg
                  {batch.hatchingEggBatch &&
                    ` · Min. ${batch.hatchingEggBatch.minOrderEggs}`}
                </span>
                {batch.hatchingEggBatch && (
                  <span className="type-mono-sm text-success">
                    Collected {formatDate(batch.hatchingEggBatch.collectedAt)}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
