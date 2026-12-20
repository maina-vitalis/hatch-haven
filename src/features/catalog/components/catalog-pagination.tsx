import { PageLinks } from "@/components/page-links";

import type { CatalogFilters } from "../schema";
import { catalogHref } from "./catalog-filters";

export function CatalogPagination({
  filters,
  page,
  totalPages,
}: {
  filters: CatalogFilters;
  page: number;
  totalPages: number;
}) {
  return (
    <PageLinks
      page={page}
      totalPages={totalPages}
      href={(value) => catalogHref(filters, value)}
    />
  );
}
