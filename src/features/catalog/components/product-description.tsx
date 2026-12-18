"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function ProductDescription({ html }: { html: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-col items-start gap-2">
      <div
        className={cn(
          "rich-text type-body-lg text-muted-foreground",
          !expanded && "line-clamp-4",
        )}
        // Already cleaned by sanitizeRichText in the server component.
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="type-label-md underline underline-offset-4"
      >
        {expanded ? "Show less" : "Read more"}
      </button>
    </div>
  );
}
