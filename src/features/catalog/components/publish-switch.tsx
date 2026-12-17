"use client";

import { useOptimistic, useState, useTransition } from "react";

import { Switch } from "@/components/ui/switch";

import { setPublished } from "../admin-actions";

type Props = { productId: string; name: string; isPublished: boolean };

export function PublishSwitch({ productId, name, isPublished }: Props) {
  const [checked, setChecked] = useOptimistic(isPublished);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleChange(next: boolean) {
    setFailed(false);
    startTransition(async () => {
      setChecked(next);
      try {
        await setPublished({ productId, isPublished: next });
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <div className="flex items-center gap-2">
      <Switch
        aria-label={`Show ${name} in the store`}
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
