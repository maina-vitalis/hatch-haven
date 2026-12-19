import Link from "next/link";
import { Suspense } from "react";

import { getPublishedSpecies } from "@/features/catalog/queries";
import { speciesPages } from "@/features/catalog/species-pages";
import { site } from "@/lib/site";

// Crawlable links to every species page that has live birds.
async function SpeciesLinks() {
  const species = await getPublishedSpecies();

  if (species.length === 0) return null;

  return (
    <nav
      aria-label="Browse birds"
      className="type-body-sm mx-auto w-full max-w-7xl border-b px-4 py-4 text-muted-foreground lg:px-8"
    >
      <ul className="flex flex-wrap gap-x-4 gap-y-1">
        {species.map((value) => (
          <li key={value}>
            <Link
              href={`/birds/${speciesPages[value].slug}`}
              className="inline-flex min-h-6 items-center hover:text-primary"
            >
              {speciesPages[value].heading}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t">
      <Suspense fallback={null}>
        <SpeciesLinks />
      </Suspense>
      <div className="type-body-sm mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-6 text-muted-foreground sm:flex-row sm:justify-between lg:px-8">
        <div className="flex flex-col gap-1">
          <p>
            {site.name} · {site.location}
          </p>
          <p>{site.hours}</p>
          <p>48-Hour Live-Arrival Guarantee</p>
          <a
            href={`tel:${site.phone.replaceAll(" ", "")}`}
            className="inline-flex min-h-6 items-center self-start hover:text-primary"
          >
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="inline-flex min-h-6 items-center self-start hover:text-primary">
            {site.email}
          </a>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <ul className="flex gap-4">
            {site.social.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-6 items-center self-start hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex gap-4">
            <li>
              <Link
                href="/privacy"
                className="inline-flex min-h-6 items-center hover:text-primary"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="inline-flex min-h-6 items-center hover:text-primary"
              >
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
