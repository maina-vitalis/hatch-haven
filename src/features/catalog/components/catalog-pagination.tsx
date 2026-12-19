import Link from "next/link";

import { cn } from "@/lib/utils";

import type { CatalogFilters } from "../schema";
import { catalogHref } from "./catalog-filters";

// 1 … 4 5 6 … 12: the first and last page, and the pages next to this one.
function pageList(page: number, totalPages: number) {
  const pages = new Set(
    [1, page - 1, page, page + 1, totalPages].filter(
      (value) => value >= 1 && value <= totalPages,
    ),
  );

  const sorted = [...pages].sort((a, b) => a - b);

  return sorted.flatMap((value, index) =>
    index > 0 && value - sorted[index - 1] > 1 ? ["gap", value] : [value],
  );
}

const linkClass =
  "type-label-lg inline-flex h-10 min-w-10 items-center justify-center border px-3 transition-colors hover:border-primary";

export function CatalogPagination({
  filters,
  page,
  totalPages,
}: {
  filters: CatalogFilters;
  page: number;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-2 pt-2"
    >
      {page > 1 && (
        <Link
          href={catalogHref(filters, page - 1)}
          rel="prev"
          className={linkClass}
        >
          ← Previous
        </Link>
      )}

      {pageList(page, totalPages).map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} aria-hidden="true" className="px-1">
            …
          </span>
        ) : (
          <Link
            key={item}
            href={catalogHref(filters, item as number)}
            aria-label={`Page ${item}`}
            aria-current={item === page ? "page" : undefined}
            className={cn(
              linkClass,
              item === page &&
                "border-primary bg-primary-muted text-primary-muted-foreground",
            )}
          >
            {item}
          </Link>
        ),
      )}

      {page < totalPages && (
        <Link
          href={catalogHref(filters, page + 1)}
          rel="next"
          className={linkClass}
        >
          Next →
        </Link>
      )}
    </nav>
  );
}
