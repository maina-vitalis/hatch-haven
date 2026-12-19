"use client";

import { ChevronDownIcon, SlidersHorizontalIcon } from "lucide-react";
import { useId, useState } from "react";

import { cn } from "@/lib/utils";

// On phones the filters sit behind one button so the products stay near the
// top. From the lg breakpoint up the panel is always open and the button hides.
export function FilterPanel({
  activeCount,
  children,
}: {
  activeCount: number;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <aside
      aria-label="Catalog filters"
      className="flex w-full shrink-0 flex-col border bg-card shadow-sm lg:w-64 xl:w-56"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="type-label-lg flex items-center justify-between gap-2 p-4 lg:hidden"
      >
        <span className="flex items-center gap-2">
          <SlidersHorizontalIcon className="size-4" aria-hidden="true" />
          Filters
          {activeCount > 0 && (
            <span className="bg-primary px-1.5 text-primary-foreground tabular-nums">
              {activeCount}
            </span>
          )}
        </span>
        <ChevronDownIcon
          className={cn("size-4 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        className={cn(
          "flex-col gap-6 border-t p-6 lg:flex lg:border-t-0 xl:p-4",
          open ? "flex" : "hidden",
        )}
      >
        {children}
      </div>
    </aside>
  );
}
