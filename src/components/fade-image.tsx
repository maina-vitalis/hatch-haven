"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

import { cn } from "@/lib/utils";

// Shows the image only once it has fully loaded, then fades it in. Without
// this the browser paints a photo piece by piece as it downloads. The grey
// box behind it (bg-muted on the parent) shows in the meantime.
export function FadeImage({ className, onLoad, onError, ...props }: ImageProps) {
  const [ready, setReady] = useState(false);

  return (
    // alt is part of props, so callers still have to provide it.
    // eslint-disable-next-line jsx-a11y/alt-text
    <Image
      {...props}
      onLoad={(event) => {
        setReady(true);
        onLoad?.(event);
      }}
      // A broken image should not leave an invisible box behind.
      onError={(event) => {
        setReady(true);
        onError?.(event);
      }}
      className={cn(
        "transition-opacity duration-500 motion-reduce:transition-none",
        ready ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
