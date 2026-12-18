"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { authClient } from "@/lib/auth-client";

import { signInSchema } from "../schemas";
import { PasswordInput } from "./password-input";
import { getNext, withNext } from "@/lib/safe-next";
import { KeepNextLink } from "./keep-next-link";

type Errors = { email?: string[]; password?: string[]; form?: string };

export function SignInForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const result = signInSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});
    setPending(true);

    const { error } = await authClient.signIn.email(result.data);

    //redirect if not verified
    if (error?.code === "EMAIL_NOT_VERIFIED") {
      setPending(false);
      router.push(
        withNext(
          `/verify-email?email=${encodeURIComponent(result.data.email)}`,
          getNext(),
        ),
      );
      return;
    }

    //display the error if its another error
    if (error) {
      setErrors({
        form: error.message ?? "Something went wrong. Please try again.",
      });
      setPending(false);
      return;
    }

    setPending(false);
    router.push(getNext());
    router.refresh();
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit}>
      <FieldGroup>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">Email Address</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="wanjiku@example.co.ke"
            aria-invalid={!!errors.email}
            className="h-10"
          />
          <FieldError>{errors.email?.[0]}</FieldError>
        </Field>

        <Field data-invalid={!!errors.password}>
          <div className="flex items-center justify-between gap-2">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <KeepNextLink
              href="/forgot-password"
              className="type-body-sm text-primary underline"
            >
              Forgot password?
            </KeepNextLink>
          </div>{" "}
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            aria-invalid={!!errors.password}
          />
          <FieldError>{errors.password?.[0]}</FieldError>
        </Field>

        <FieldError>{errors.form}</FieldError>

        <Button type="submit" className="h-10 w-full" disabled={pending}>
          {pending ? "Signing In…" : "Sign In"}
        </Button>
      </FieldGroup>
    </form>
  );
}
