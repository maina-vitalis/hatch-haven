import Form from "next/form";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatKes } from "@/lib/format";
import { cn } from "@/lib/utils";

import { sexLabels } from "../labels";
import { FilterPanel } from "./filter-panel";
import type { CatalogFilters as Filters } from "../schema";

const speciesOptions = [
  { value: undefined, label: "All Birds" },
  { value: "pigeon", label: "Fancy Pigeons" },
  { value: "peafowl", label: "Peafowl" },
  { value: "pheasant", label: "Ornamental Pheasants" },
  { value: "poultry", label: "Poultry" },
  { value: "waterfowl", label: "Waterfowl" },
  { value: "parrot", label: "Parrots" },
  { value: "turkey", label: "Turkeys" },
  { value: "guinea_fowl", label: "Guinea Fowl" },
  { value: "crane", label: "Cranes" },
] as const;

const sortOptions = [
  { value: "newest", label: "Newest Arrivals" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
] as const;

const sexOptions = [
  { value: undefined, label: "Any Sex" },
  ...Object.entries(sexLabels).map(([value, label]) => ({
    value: value as keyof typeof sexLabels,
    label,
  })),
];

const pricePresets = [
  { label: "Any Price", minPrice: undefined, maxPrice: undefined },
  { label: "Under KES 10,000", minPrice: undefined, maxPrice: 10_000 },
  { label: "KES 10,000–25,000", minPrice: 10_000, maxPrice: 25_000 },
  { label: "Over KES 25,000", minPrice: 25_000, maxPrice: undefined },
];

// Changing any filter starts again at page 1, so the page is only added when
// the pager asks for it.
export function catalogHref(
  { category, species, sex, sort, minPrice, maxPrice, q }: Omit<Filters, "page">,
  page?: number,
) {
  const params = new URLSearchParams({ category });
  if (page && page > 1) params.set("page", String(page));
  if (q) params.set("q", q);
  if (species) params.set("species", species);
  if (sex) params.set("sex", sex);
  if (minPrice) params.set("minPrice", String(minPrice));
  if (maxPrice) params.set("maxPrice", String(maxPrice));
  if (sort !== "newest") params.set("sort", sort);
  return `/catalog?${params}`;
}

export function CatalogFilters({ filters }: { filters: Filters }) {
  const isBird = filters.category === "bird";
  const activeCount = [
    isBird && filters.species,
    isBird && filters.sex,
    filters.minPrice || filters.maxPrice,
  ].filter(Boolean).length;

  return (
    <FilterPanel activeCount={activeCount}>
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

      {filters.category === "bird" && (
        <FilterGroup title="Sex">
          {sexOptions.map(({ value, label }) => (
            <FilterLink
              key={label}
              href={catalogHref({ ...filters, sex: value })}
              active={filters.sex === value}
            >
              {label}
            </FilterLink>
          ))}
        </FilterGroup>
      )}

      <FilterGroup title="Price (KES)">
        <PriceForm filters={filters} />
        {filters.category === "bird" &&
          pricePresets.map(({ label, minPrice, maxPrice }) => (
            <FilterLink
              key={label}
              href={catalogHref({ ...filters, minPrice, maxPrice })}
              active={
                filters.minPrice === minPrice && filters.maxPrice === maxPrice
              }
            >
              {label}
            </FilterLink>
          ))}
      </FilterGroup>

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
    </FilterPanel>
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

// A plain GET form, so it puts minPrice and maxPrice in the URL like the links.
function PriceForm({ filters }: { filters: Filters }) {
  return (
    <Form
      // A fresh form when a preset link changes the price.
      key={`${filters.minPrice}-${filters.maxPrice}`}
      action="/catalog"
      scroll={false}
      className="flex w-full flex-col gap-2"
    >
      <input type="hidden" name="category" value={filters.category} />
      {filters.species && (
        <input type="hidden" name="species" value={filters.species} />
      )}
      {filters.sex && <input type="hidden" name="sex" value={filters.sex} />}
      {filters.q && <input type="hidden" name="q" value={filters.q} />}
      {filters.sort !== "newest" && (
        <input type="hidden" name="sort" value={filters.sort} />
      )}
      <div className="flex gap-2">
        <Input
          type="number"
          name="minPrice"
          min={1}
          inputMode="numeric"
          placeholder="Min"
          aria-label="Minimum price in KES"
          defaultValue={filters.minPrice}
          className="h-9"
        />
        <Input
          type="number"
          name="maxPrice"
          min={1}
          inputMode="numeric"
          placeholder="Max"
          aria-label="Maximum price in KES"
          defaultValue={filters.maxPrice}
          className="h-9"
        />
      </div>
      <Button type="submit" variant="outline" className="h-9">
        Apply
      </Button>
    </Form>
  );
}

function priceLabel(minPrice?: number, maxPrice?: number) {
  const preset = pricePresets.find(
    (option) => option.minPrice === minPrice && option.maxPrice === maxPrice,
  );
  if (preset) return preset.label;
  if (minPrice && maxPrice) {
    return `${formatKes(minPrice)}–${formatKes(maxPrice).replace("KES ", "")}`;
  }
  return minPrice
    ? `From ${formatKes(minPrice)}`
    : `Up to ${formatKes(maxPrice!)}`;
}

const nouns = {
  bird: ["bird", "birds"],
  hatching_egg: ["egg batch", "egg batches"],
  supply: ["item", "items"],
} as const;

// The bar above the grid: how many results, and a chip for each filter that
// is on. Each chip is a link to the same page without that filter.
export function ActiveFilters({
  filters,
  count,
  page,
  totalPages,
}: {
  filters: Filters;
  count: number;
  page: number;
  totalPages: number;
}) {
  const { category, species, sex, minPrice, maxPrice, sort, q } = filters;
  const isBird = category === "bird";

  const chips = [
    q && {
      label: `“${q}”`,
      href: catalogHref({ ...filters, q: undefined }),
    },
    isBird &&
      species && {
        label: speciesOptions.find((option) => option.value === species)
          ?.label,
        href: catalogHref({ ...filters, species: undefined }),
      },
    isBird &&
      sex && {
        label: sexLabels[sex],
        href: catalogHref({ ...filters, sex: undefined }),
      },
    (minPrice || maxPrice) && {
      label: priceLabel(minPrice, maxPrice),
      href: catalogHref({
        ...filters,
        minPrice: undefined,
        maxPrice: undefined,
      }),
    },
  ].filter((chip) => !!chip);

  const [one, many] = nouns[category];

  return (
    <div className="flex flex-wrap items-center gap-2 border bg-card p-4 shadow-sm">
      <span className="type-mono-md tabular-nums">
        Showing {count} {count === 1 ? one : many}
        {totalPages > 1 && ` · Page ${page} of ${totalPages}`}
      </span>
      {chips.map((chip) => (
        <Link
          key={chip.label}
          href={chip.href}
          scroll={false}
          aria-label={`Remove filter: ${chip.label}`}
          className="type-label-md inline-flex items-center gap-1 bg-primary-muted px-2 py-1 text-primary-muted-foreground hover:bg-primary hover:text-primary-foreground"
        >
          {chip.label}
          <span aria-hidden="true">×</span>
        </Link>
      ))}
      {chips.length > 0 && (
        <Link
          href={catalogHref({ category, sort })}
          scroll={false}
          className="type-label-md text-muted-foreground underline hover:text-primary"
        >
          Clear All
        </Link>
      )}
    </div>
  );
}

// Searches by name, breed or description. A plain GET form, so the term lands
// in the URL next to the other filters, which ride along as hidden fields.
export function CatalogSearch({ filters }: { filters: Filters }) {
  return (
    <Form
      // A fresh box when the term changes from a chip or link.
      key={filters.q ?? ""}
      action="/catalog"
      scroll={false}
      role="search"
      className="flex w-full gap-2"
    >
      <input type="hidden" name="category" value={filters.category} />
      {filters.species && (
        <input type="hidden" name="species" value={filters.species} />
      )}
      {filters.sex && <input type="hidden" name="sex" value={filters.sex} />}
      {filters.minPrice && (
        <input type="hidden" name="minPrice" value={filters.minPrice} />
      )}
      {filters.maxPrice && (
        <input type="hidden" name="maxPrice" value={filters.maxPrice} />
      )}
      {filters.sort !== "newest" && (
        <input type="hidden" name="sort" value={filters.sort} />
      )}
      <Input
        type="search"
        name="q"
        maxLength={60}
        placeholder="Search by name or breed, e.g. Silkie"
        aria-label="Search the catalog"
        defaultValue={filters.q}
        className="h-10"
      />
      <Button type="submit" className="h-10 rounded-none px-4">
        Search
      </Button>
    </Form>
  );
}
