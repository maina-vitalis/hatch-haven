import type { OrderListFilters } from "./schemas";

// The URL of an order list with these filters. Page 1 and empty filters are
// left out to keep links short.
export function orderListHref(
  path: string,
  { status, q }: Omit<OrderListFilters, "page">,
  page = 1,
) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}
