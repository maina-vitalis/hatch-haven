"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { updateNameSchema } from "@/features/auth/schemas";
import { authClient } from "@/lib/auth-client";

type Props = { name: string; email: string };

export function ProfileForm({ name, email }: Props) {
  const router = useRouter();
  const [errors, setErrors] = useState<{ name?: string[]; form?: string }>({});
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(false);

    const result = updateNameSchema.safeParse(
      Object.fromEntries(new FormData(event.currentTarget)),
    );

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});
    setPending(true);

    const { error } = await authClient.updateUser({ name: result.data.name });

    setPending(false);

    if (error) {
      setErrors({ form: error.message ?? "We could not save your name." });
      return;
    }

    setSaved(true);
    // Refresh so the name in the menu updates too.
    router.refresh();
  }

  return (
    <form noValidate onSubmit={handleSubmit}>
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="name">Full Name</FieldLabel>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            defaultValue={name}
            aria-invalid={!!errors.name}
            className="h-10"
          />
          <FieldError>{errors.name?.[0]}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="email">Email Address</FieldLabel>
          <Input
            id="email"
            value={email}
            readOnly
            disabled
            className="h-10"
          />
          <FieldDescription>
            Your email address cannot be changed.
          </FieldDescription>
        </Field>

        <FieldError>{errors.form}</FieldError>
        {saved && (
          <p role="status" className="type-body-sm text-success">
            Your name has been saved.
          </p>
        )}

        <Button type="submit" className="h-10 self-start" disabled={pending}>
          {pending ? "Saving…" : "Save Name"}
        </Button>
      </FieldGroup>
    </form>
  );
}
