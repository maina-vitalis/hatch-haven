import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function HomePage() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-4 py-12 lg:px-8">
      <h1 className="type-display max-w-2xl text-balance">
        Pedigreed birds, raised with care in Ruai
      </h1>
      <p className="type-body-lg max-w-xl text-muted-foreground">
        Fancy pigeons, peafowl, and ornamental poultry, plus fertile hatching
        eggs and the supplies we use ourselves.
      </p>
      <Link href="/catalog?category=bird" className={buttonVariants()}>
        Browse Live Birds
      </Link>
    </section>
  );
}
