import Image from "next/image";
import Link from "next/link";

import eggs from "../../../../public/category-images/eggs.jpeg";
import pigeon from "../../../../public/category-images/fancy-pigeons.jpeg";
import silkie from "../../../../public/category-images/heritage-birds.jpg";
import peafowl from "../../../../public/category-images/peafowl.jpeg";

const categories = [
  {
    href: "/catalog?category=bird&species=pigeon",
    title: "Fancy Pigeons",
    text: "Jacobin, Owl & Fantail",
    image: pigeon,
    alt: "White frillback pigeon with curled wing feathers",
  },
  {
    href: "/catalog?category=bird&species=peafowl",
    title: "Peafowl",
    text: "Estate ornamental birds",
    image: peafowl,
    alt: "Blue peacock standing side-on",
  },
  {
    href: "/catalog?category=bird&species=poultry",
    title: "Heritage Poultry",
    text: "Ayam Cemani & Silkies",
    image: silkie,
    alt: "White Silkie hen with fluffy plumage",
  },
  {
    href: "/catalog?category=hatching_egg",
    title: "Fertile Eggs",
    text: "Fresh from our own flocks",
    image: eggs,
    alt: "Pile of brown hatching eggs on a wooden board",
  },
];

export function CategoryTiles() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-4">
      {categories.map(({ href, title, text, image, alt }) => (
        <Link
          key={title}
          href={href}
          className="group flex flex-col gap-1 border bg-card p-4 transition-colors  hover:border-primary sm:last:col-span-1"
        >
          <span className="relative mb-2 block aspect-square overflow-hidden bg-muted">
            <Image
              src={image}
              alt={alt}
              fill
              placeholder="blur"
              sizes="(min-width: 640px) 25vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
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
