import Image from "next/image";

import { cn } from "@/lib/utils";

import logoMark from "../../public/logo-mark.png";

// The rooster from the logo. The light tile keeps the dark green visible in
// dark mode.
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex size-8 shrink-0 items-center justify-center",
        className,
      )}
    >
      <Image src={logoMark} alt="" className="size-full object-contain" />
    </span>
  );
}
