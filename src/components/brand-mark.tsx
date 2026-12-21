import Image from "next/image";

import { cn } from "@/lib/utils";

import logoMark from "../../public/logo-tight.svg";

// The rooster from the logo, cropped tight. Height sets the size; width
// follows the logo's own shape so it never stretches.
export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("flex h-12 shrink-0 items-center", className)}>
      <Image src={logoMark} alt="" className="h-full w-auto" />
    </span>
  );
}
