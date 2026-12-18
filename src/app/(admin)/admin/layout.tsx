import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { StoreIcon } from "lucide-react";

import { AdminSidebar } from "@/components/navigation/admin-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { UserMenu } from "@/features/auth/components/user-menu";

export const metadata: Metadata = {
  title: { template: "%s | Hatch Haven Admin", default: "Hatch Haven Admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background px-4">
          <SidebarTrigger />
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/" aria-label="Go to Store" />}
            >
              <StoreIcon />
              <span className="hidden sm:inline">Go to Store</span>
            </Button>
            <ThemeToggle />
            <Suspense fallback={<Skeleton className="size-8" />}>
              <UserMenu />
            </Suspense>
          </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
