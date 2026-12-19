import type { CatalogFilters } from "./schema";

export type Species = NonNullable<CatalogFilters["species"]>;

const delivery =
  "We deliver across Kenya or you can collect from our farm in Nanyuki, Laikipia County.";

// One search-friendly landing page per species, at /birds/<slug>. The copy
// names the breeds we keep so the page matches what people type into Google.
export const speciesPages: Record<
  Species,
  { slug: string; title: string; heading: string; intro: string }
> = {
  pigeon: {
    slug: "fancy-pigeons",
    title: "Fancy Pigeons for Sale in Kenya",
    heading: "Fancy Pigeons for Sale in Kenya",
    intro: `Show-quality fancy pigeons raised on our farm in Nanyuki, including Jacobin, Fantail, Trumpeter, Porter and Capuchine. ${delivery}`,
  },
  peafowl: {
    slug: "peafowl",
    title: "Peacocks & Peafowl for Sale in Kenya",
    heading: "Peacocks & Peafowl for Sale in Kenya",
    intro: `Indian Blue, Black Shoulder and Piebald peacocks from our farm in Nanyuki. ${delivery}`,
  },
  pheasant: {
    slug: "ornamental-pheasants",
    title: "Ornamental Pheasants for Sale in Kenya",
    heading: "Ornamental Pheasants for Sale in Kenya",
    intro: `Golden pheasants and other ornamental pheasants for aviaries and collections. ${delivery}`,
  },
  poultry: {
    slug: "chickens",
    title: "Chickens & Bantams for Sale in Kenya",
    heading: "Chickens & Bantams for Sale in Kenya",
    intro: `Silkie, Brahma, Sebright and Pekin bantams, Ayam Cemani, Polish and more, raised at our farm in Nanyuki. ${delivery}`,
  },
  waterfowl: {
    slug: "ducks-geese-and-swans",
    title: "Ducks, Geese & Swans for Sale in Kenya",
    heading: "Ducks, Geese & Swans for Sale in Kenya",
    intro: `Muscovy, Khaki Campbell, Indian Runner and Rouen ducks, geese, mandarin ducks and swans. ${delivery}`,
  },
  parrot: {
    slug: "parrots",
    title: "Parrots & Lovebirds for Sale in Kenya",
    heading: "Parrots & Lovebirds for Sale in Kenya",
    intro: `African Grey parrots, Indian Ringnecks, cockatiels and lovebirds. ${delivery}`,
  },
  turkey: {
    slug: "turkeys",
    title: "Turkeys for Sale in Kenya",
    heading: "Turkeys for Sale in Kenya",
    intro: `Royal Palm, Red Bourbon, White Holland and Black Norfolk turkeys from our farm in Nanyuki. ${delivery}`,
  },
  guinea_fowl: {
    slug: "guinea-fowl",
    title: "Guinea Fowl for Sale in Kenya",
    heading: "Guinea Fowl for Sale in Kenya",
    intro: `Pearl guinea fowl (kanga) and vulturine guinea fowl. ${delivery}`,
  },
  crane: {
    slug: "cranes",
    title: "Cranes for Sale in Kenya",
    heading: "Cranes for Sale in Kenya",
    intro: `Ornamental cranes for large gardens and estates. ${delivery}`,
  },
};

export function speciesFromSlug(slug: string) {
  const entry = Object.entries(speciesPages).find(
    ([, page]) => page.slug === slug,
  );

  return entry ? (entry[0] as Species) : undefined;
}
