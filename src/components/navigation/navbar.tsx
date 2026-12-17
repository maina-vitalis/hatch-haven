import { Suspense } from "react";
import Link from "next/link";
import { BirdIcon } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Skeleton } from "@/components/ui/skeleton";
import { UserMenu } from "@/features/auth/components/user-menu";
import { navLinks } from "@/lib/nav-links";
import { MobileNav } from "./mobile-nav";
import { CartDrawer } from "@/features/cart/components/cart-drawer";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4 lg:px-8">
        <MobileNav />

        <Link href="/" className="type-title-md flex items-center gap-2">
          <span className="flex size-8 items-center justify-center bg-primary text-primary-foreground">
            <BirdIcon className="size-4" />
          </span>
          Hatch Haven
        </Link>

        <nav className="ml-6 hidden gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="type-label-lg text-muted-foreground hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Suspense fallback={<Skeleton className="size-8" />}>
            <UserMenu />
          </Suspense>
          <CartDrawer />
        </div>
      </div>
    </header>
  );
}
