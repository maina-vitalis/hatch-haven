import type { Metadata } from "next";
import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import { site } from "@/lib/site";
import peacock from "./../../../public/assets/parrot2.jpg";

// Sign-in pages have nothing to find in search.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid flex-1 grid-rows-[auto_1fr] lg:grid-cols-12 lg:grid-rows-1">
      <aside className="relative h-56 overflow-hidden lg:col-span-9 lg:h-auto">
        <Image
          src={peacock}
          alt="Blue peacock with its tail feathers fanned out"
          fill
          preload
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/85 via-black/25 to-transparent p-6 lg:p-8">
          <div className="hidden max-w-lg flex-col gap-2 text-white lg:flex">
            <p className="type-mono-sm tracking-wider uppercase">
              {site.location}, Kenya
            </p>
            <p className="type-headline-lg text-balance">
              Pedigreed fancy pigeons &amp; ornamental fowl, bred with verified
              care.
            </p>
            <p className="type-body-md text-white/90">
              48-hour live-arrival guarantee on crate delivery across Kenya.
            </p>
          </div>
        </div>
      </aside>

      <div className="flex flex-col justify-between gap-6 p-4 sm:p-6 lg:col-span-3 lg:p-8">
        <Link
          href="/"
          className="type-label-md flex items-center gap-1 self-end text-muted-foreground hover:text-primary"
        >
          <ArrowLeftIcon className="size-4" />
          Back to Storefront
        </Link>

        <main className="mx-auto w-full max-w-md">{children}</main>

        <footer className="type-body-sm text-center text-muted-foreground">
          {site.name} · {site.location}
        </footer>
      </div>
    </div>
  );
}
