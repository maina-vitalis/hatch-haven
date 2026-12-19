"use client";

import { useOptimistic, useState, useTransition } from "react";

import { Switch } from "@/components/ui/switch";

import { setFeatured } from "../admin-actions";

type Props = { productId: string; name: string; isFeatured: boolean };

export function FeatureSwitch({ productId, name, isFeatured }: Props) {
  const [checked, setChecked] = useOptimistic(isFeatured);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleChange(next: boolean) {
    setFailed(false);
    startTransition(async () => {
      setChecked(next);
      try {
        await setFeatured({ productId, isFeatured: next });
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <div className="flex items-center gap-2">
      <Switch
        aria-label={`Feature ${name} on the home page`}
        checked={checked}
        disabled={pending}
        onCheckedChange={handleChange}
      />
      {failed && (
        <span role="alert" className="type-body-sm text-destructive">
          Not saved
        </span>
      )}
    </div>
  );
}
