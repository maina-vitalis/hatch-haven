import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

import peacock from "../../../../public/assets/peacock-auth.jpg";

export function Hero() {
  return (
    <section className="border-b bg-card">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-8 lg:grid-cols-2 lg:px-8 lg:py-12">
        <div className="flex flex-col items-start gap-4">
          <span className="type-label-md bg-primary-muted px-2 py-1 text-primary-muted-foreground">
            {site.location}, Kenya
          </span>
          <h1 className="type-display text-balance">
            Pedigreed Fancy Pigeons &amp; Ornamental Fowl, Bred with Care
          </h1>
          <p className="type-body-lg max-w-prose text-muted-foreground">
            Healthy birds with a 48-hour live-arrival guarantee.
            Delivered in ventilated crates across Kenya, or collected from our
            farm in {site.town}.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/catalog?category=bird"
              className={cn(buttonVariants(), "h-11 px-6")}
            >
              Browse Live Birds
            </Link>
            <Link
              href="/catalog?category=hatching_egg"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 px-6",
              )}
            >
              Shop Fertile Eggs
            </Link>
          </div>
        </div>

        <div className="relative aspect-video overflow-hidden border">
          <Image
            src={peacock}
            alt="Blue peacock with its tail feathers fanned out"
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
