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

import { signUpSchema } from "../schemas";
import { PasswordInput } from "./password-input";
import { getNext, withNext } from "@/lib/safe-next";

type Errors = {
  name?: string[];
  email?: string[];
  password?: string[];
  form?: string;
};

export function SignUpForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const result = signUpSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});
    setPending(true);

    const { error } = await authClient.signUp.email(result.data);

    if (error) {
      setErrors({
        form: error.message ?? "Something went wrong. Please try again.",
      });
      setPending(false);
      return;
    }

    setPending(false);
    router.push(
      withNext(
        `/verify-email?email=${encodeURIComponent(result.data.email)}`,
        getNext(),
      ),
    );
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit}>
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="name">Full Name</FieldLabel>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Wanjiku Kamau"
            aria-invalid={!!errors.name}
            className="h-10"
          />
          <FieldError>{errors.name?.[0]}</FieldError>
        </Field>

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
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            aria-invalid={!!errors.password}
          />
          <FieldError>{errors.password?.[0]}</FieldError>
        </Field>

        <FieldError>{errors.form}</FieldError>

        <Button type="submit" className="h-10 w-full" disabled={pending}>
          {pending ? "Creating Account…" : "Create Account"}
        </Button>
      </FieldGroup>
    </form>
  );
}
