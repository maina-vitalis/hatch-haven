import Form from "next/form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import type { OrderListFilters } from "../schemas";

// A GET form: the search ends up in the URL (?q=), and keeps the status tab.
export function OrderSearch({
  path,
  filters,
  placeholder,
}: {
  path: string;
  filters: OrderListFilters;
  placeholder: string;
}) {
  return (
    <Form
      // A fresh box when the term changes from a link.
      key={filters.q ?? ""}
      action={path}
      scroll={false}
      role="search"
      className="flex w-full max-w-md gap-2"
    >
      {filters.status && (
        <input type="hidden" name="status" value={filters.status} />
      )}
      <Input
        type="search"
        name="q"
        maxLength={60}
        placeholder={placeholder}
        aria-label="Search orders"
        defaultValue={filters.q}
        className="h-10"
      />
      <Button type="submit" className="h-10 rounded-none px-4">
        Search
      </Button>
    </Form>
  );
}
