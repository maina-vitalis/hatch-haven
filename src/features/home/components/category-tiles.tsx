import Link from "next/link";
import {
  BirdIcon,
  CrownIcon,
  EggIcon,
  FeatherIcon,
  WheatIcon,
} from "lucide-react";

const categories = [
  {
    href: "/catalog?category=bird&species=pigeon",
    title: "Fancy Pigeons",
    text: "Jacobin, Owl & Fantail",
    icon: FeatherIcon,
  },
  {
    href: "/catalog?category=bird&species=peafowl",
    title: "Peafowl",
    text: "Estate ornamental birds",
    icon: CrownIcon,
  },
  {
    href: "/catalog?category=bird&species=poultry",
    title: "Heritage Poultry",
    text: "Ayam Cemani & Silkies",
    icon: BirdIcon,
  },
  {
    href: "/catalog?category=hatching_egg",
    title: "Fertile Eggs",
    text: "Fresh from our own flocks",
    icon: EggIcon,
  },
  {
    href: "/catalog?category=supply",
    title: "Coop & Supplies",
    text: "Grains, drinkers & crates",
    icon: WheatIcon,
  },
];

export function CategoryTiles() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {categories.map(({ href, title, text, icon: Icon }) => (
        <Link
          key={title}
          href={href}
          className="group flex flex-col gap-1 border bg-card p-4 transition-colors last:col-span-2 hover:border-primary sm:last:col-span-1"
        >
          <span className="mb-2 flex aspect-video items-center justify-center bg-muted text-primary">
            <Icon className="size-8" />
          </span>
          <span className="type-title-md group-hover:text-primary">
            {title}
          </span>
          <span className="type-body-sm text-muted-foreground">{text}</span>
        </Link>
      ))}
    </div>
  );
}
