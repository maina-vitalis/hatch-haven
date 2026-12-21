import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "lucide-react";

import { Footer } from "@/components/navigation/footer";
import { Navbar } from "@/components/navigation/navbar";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/lib/nav-links";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

// Shown for unknown URLs and wherever a page calls notFound(). It sits in the
// root layout, outside (storefront), so it brings its own navbar and footer.
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 items-center">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-8 lg:py-24">
          <div className="flex flex-col items-start gap-6">
            <p className="type-mono-md border bg-muted px-2 py-1 text-muted-foreground">
              Error 404
            </p>
            <h1 className="type-display max-w-xl">
              This one has flown the coop.
            </h1>
            <p className="type-body-lg max-w-xl text-muted-foreground">
              The page you are looking for has moved, sold, or never existed.
              The bird you wanted may have found a new home. Have a look at
              what is available now.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="h-11 px-5"
                nativeButton={false}
                render={<Link href="/catalog?category=bird" />}
              >
                Browse Live Birds
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 px-5"
                nativeButton={false}
                render={<Link href="/" />}
              >
                Back to Home
              </Button>
            </div>
          </div>

          <aside className="flex flex-col gap-4 self-center border bg-card p-6">
            <h2 className="type-title-lg">Where to Next</h2>
            <ul className="flex flex-col divide-y border-y">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="type-label-lg flex items-center justify-between py-3 transition-colors hover:text-primary"
                  >
                    {link.label}
                    <ArrowRightIcon aria-hidden className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="type-body-sm text-muted-foreground">
              Looking for a particular bird? Call the farm in {site.town}.
            </p>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="type-mono-md inline-flex items-center gap-2 self-start text-primary hover:underline"
            >
              <PhoneIcon aria-hidden className="size-4" />
              {site.phone}
            </a>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
