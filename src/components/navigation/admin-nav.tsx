"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BirdIcon,
  LayoutDashboardIcon,
  NewspaperIcon,
  ReceiptTextIcon,
} from "lucide-react";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

// Add each admin page here when it is built.
const links = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboardIcon },
  { href: "/admin/orders", label: "Orders", icon: ReceiptTextIcon },
  { href: "/admin/products", label: "Products", icon: BirdIcon },
  { href: "/admin/blog", label: "Blog", icon: NewspaperIcon },
];

export function AdminNav() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarMenu>
      {links.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <SidebarMenuItem key={href}>
            <SidebarMenuButton
              isActive={isActive}
              tooltip={label}
              render={
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpenMobile(false)}
                />
              }
            >
              <Icon />
              <span>{label}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}
