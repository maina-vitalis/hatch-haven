"use client";

import { useRef, useState } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { PasswordInput } from "@/features/auth/components/password-input";
import { changePasswordSchema } from "@/features/auth/schemas";
import { authClient } from "@/lib/auth-client";

type Errors = {
  currentPassword?: string[];
  newPassword?: string[];
  confirmPassword?: string[];
  form?: string;
};

export function PasswordForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(false);

    const formData = new FormData(event.currentTarget);
    const result = changePasswordSchema.safeParse({
      ...Object.fromEntries(formData),
      signOutOthers: formData.has("signOutOthers"),
    });

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});
    setPending(true);

    const { error } = await authClient.changePassword({
      currentPassword: result.data.currentPassword,
      newPassword: result.data.newPassword,
      revokeOtherSessions: result.data.signOutOthers,
    });

    setPending(false);

    if (error) {
      // Better Auth says "Invalid password" when the current one is wrong.
      const wrongPassword = error.code === "INVALID_PASSWORD";
      setErrors(
        wrongPassword
          ? { currentPassword: ["That is not your current password."] }
          : { form: error.message ?? "We could not change your password." },
      );
      return;
    }

    formRef.current?.reset();
    setSaved(true);
  }

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit}>
      <FieldGroup>
        <Field data-invalid={!!errors.currentPassword}>
          <FieldLabel htmlFor="currentPassword">Current Password</FieldLabel>
          <PasswordInput
            id="currentPassword"
            name="currentPassword"
            autoComplete="current-password"
            aria-invalid={!!errors.currentPassword}
          />
          <FieldError>{errors.currentPassword?.[0]}</FieldError>
        </Field>

        <Field data-invalid={!!errors.newPassword}>
          <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
          <PasswordInput
            id="newPassword"
            name="newPassword"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            aria-invalid={!!errors.newPassword}
          />
          <FieldError>{errors.newPassword?.[0]}</FieldError>
        </Field>

        <Field data-invalid={!!errors.confirmPassword}>
          <FieldLabel htmlFor="confirmPassword">
            Confirm New Password
          </FieldLabel>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
          />
          <FieldError>{errors.confirmPassword?.[0]}</FieldError>
        </Field>

        <label className="type-body-md flex items-center gap-3">
          <input
            type="checkbox"
            name="signOutOthers"
            defaultChecked
            className="size-4 accent-primary"
          />
          Sign me out of my other devices
        </label>

        <FieldError>{errors.form}</FieldError>
        {saved && (
          <p role="status" className="type-body-sm text-success">
            Your password has been changed.
          </p>
        )}

        <Button type="submit" className="h-10 self-start" disabled={pending}>
          {pending ? "Changing…" : "Change Password"}
        </Button>
      </FieldGroup>
    </form>
  );
}
