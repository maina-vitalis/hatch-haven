"use client";

import { useState } from "react";
import { FadeImage } from "@/components/fade-image";
import { BirdIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type Props = { images: string[]; name: string };

export function ProductGallery({ images, name }: Props) {
  const [selected, setSelected] = useState(0);
  // A product edited to have fewer photos could leave this out of range.
  const current = images[selected] ?? images[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden border bg-muted">
        {current ? (
          <FadeImage
            key={current}
            src={current}
            alt={name}
            fill
            preload={current === images[0]}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <BirdIcon className="size-24 text-muted-foreground" />
        )}
      </div>

      {images.length > 1 && (
        <ul className="grid grid-cols-6 gap-2" aria-label={`Photos of ${name}`}>
          {images.map((url, index) => (
            <li key={url}>
              <button
                type="button"
                aria-label={`Show photo ${index + 1} of ${images.length}`}
                aria-pressed={url === current}
                onClick={() => setSelected(index)}
                className={cn(
                  "relative block aspect-square w-full overflow-hidden border-2 bg-muted",
                  url === current
                    ? "border-primary"
                    : "border-transparent opacity-75 hover:opacity-100",
                )}
              >
                <FadeImage
                  src={url}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 8vw, 16vw"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
