import { ArrowLeftIcon, BirdIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import peacock from "./../../../public/assets/peacock-auth.jpg";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid flex-1 grid-rows-[auto_1fr] lg:grid-cols-12 lg:grid-rows-1">
      <aside className="relative h-56 overflow-hidden lg:col-span-7 lg:h-auto">
        <Image
          src={peacock}
          alt="Timber aviary at Hatch Haven Acres in Ruai, Nairobi"
          fill
          preload
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-between bg-linear-to-t from-black/85 via-black/25 to-transparent p-6 lg:p-8">
          <Link
            href="/"
            className="type-title-md flex items-center gap-2 self-start rounded-full border bg-card px-4 py-1 text-card-foreground"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <BirdIcon className="size-4" />
            </span>
            Hatch Haven
          </Link>

          <div className="hidden max-w-lg flex-col gap-2 text-white lg:flex">
            <p className="type-mono-sm tracking-wider uppercase">
              Ruai Aviary · Nairobi, Kenya
            </p>
            <p className="type-headline-lg text-balance">
              Pedigreed fancy pigeons &amp; ornamental fowl, bred with verified
              care.
            </p>
            <p className="type-body-md text-white/90">
              Closed alloy ring IDs, PMV-1 vaccination logs, and 48-hour
              live-arrival crate delivery.
            </p>
          </div>
        </div>
      </aside>

      <div className="flex flex-col justify-between gap-6 p-4 sm:p-6 lg:col-span-5 lg:p-8">
        <Link
          href="/"
          className="type-label-md flex items-center gap-1 self-end text-muted-foreground hover:text-primary"
        >
          <ArrowLeftIcon className="size-4" />
          Back to Storefront
        </Link>

        <main className="mx-auto w-full max-w-md">{children}</main>

        <footer className="type-body-sm text-center text-muted-foreground">
          Hatch Haven Acres · Ruai, Nairobi
        </footer>
      </div>
    </div>
  );
}
