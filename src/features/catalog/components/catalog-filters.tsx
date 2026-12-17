import Link from "next/link";

import { cn } from "@/lib/utils";

import type { CatalogFilters as Filters } from "./../schema";

const speciesOptions = [
  { value: undefined, label: "All Birds" },
  { value: "pigeon", label: "Fancy Pigeons" },
  { value: "peafowl", label: "Peafowl" },
  { value: "pheasant", label: "Ornamental Pheasants" },
  { value: "poultry", label: "Poultry" },
  { value: "waterfowl", label: "Waterfowl" },
] as const;

const sortOptions = [
  { value: "newest", label: "Newest Arrivals" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
] as const;

function catalogHref({ category, species, sort }: Filters) {
  const params = new URLSearchParams({ category });
  if (species) params.set("species", species);
  if (sort !== "newest") params.set("sort", sort);
  return `/catalog?${params}`;
}

export function CatalogFilters({ filters }: { filters: Filters }) {
  return (
    <aside
      aria-label="Catalog filters"
      className="flex w-full shrink-0 flex-col gap-6 border bg-card p-6 shadow-sm lg:w-64"
    >
      {filters.category === "bird" && (
        <FilterGroup title="Species">
          {speciesOptions.map(({ value, label }) => (
            <FilterLink
              key={label}
              href={catalogHref({ ...filters, species: value })}
              active={filters.species === value}
            >
              {label}
            </FilterLink>
          ))}
        </FilterGroup>
      )}

      <FilterGroup title="Sort By">
        {sortOptions.map(({ value, label }) => (
          <FilterLink
            key={value}
            href={catalogHref({ ...filters, sort: value })}
            active={filters.sort === value}
          >
            {label}
          </FilterLink>
        ))}
      </FilterGroup>
    </aside>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="type-label-lg">{title}</h2>
      <div className="flex flex-wrap gap-2 lg:flex-col">{children}</div>
    </div>
  );
}

function FilterLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={cn(
        "type-body-md border px-3 py-1.5 transition-colors hover:border-primary",
        active &&
          "border-primary bg-primary-muted text-primary-muted-foreground",
      )}
    >
      {children}
    </Link>
  );
}
