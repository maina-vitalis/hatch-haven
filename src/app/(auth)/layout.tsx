import type { Metadata } from "next";
import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import { site } from "@/lib/site";
import cockatoos from "./../../../public/assets/parrot2.jpg";

// Sign-in pages have nothing to find in search.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid flex-1 lg:grid-cols-[1fr_28rem] xl:grid-cols-[1fr_32rem]">
      {/* The photo is decoration: phones and tablets go straight to the form. */}
      <aside className="relative hidden overflow-hidden lg:block">
        <Image
          src={cockatoos}
          alt="Two sulphur-crested cockatoos with their yellow crests raised"
          fill
          preload
          sizes="(min-width: 1280px) calc(100vw - 32rem), calc(100vw - 28rem)"
          className="object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/85 via-black/25 to-transparent p-6 lg:p-8">
          <div className="flex max-w-lg flex-col gap-2 text-white">
            <p className="type-mono-sm tracking-wider uppercase">
              {site.location}, Kenya
            </p>
            <p className="type-headline-lg text-balance">
              Fancy pigeons &amp; ornamental fowl, raised with daily
              care.
            </p>
            <p className="type-body-md text-white/90">
              48-hour live-arrival guarantee on crate delivery across Kenya.
            </p>
          </div>
        </div>
      </aside>

      <div className="flex flex-col justify-between gap-6 p-4 sm:p-6 lg:p-8">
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
