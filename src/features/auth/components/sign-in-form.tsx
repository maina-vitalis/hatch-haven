"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { authClient } from "@/lib/auth-client";

import { signInSchema } from "../schemas";

type Errors = { email?: string[]; password?: string[]; form?: string };

export function SignInForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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

    if (error) {
      setErrors({
        form:
          error.code === "EMAIL_NOT_VERIFIED"
            ? "Verify your email before signing in."
            : (error.message ?? "Something went wrong. Please try again."),
      });
      setPending(false);
      return;
    }

    router.push("/");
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
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <InputGroup className="h-10">
            <InputGroupInput
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              aria-invalid={!!errors.password}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-sm"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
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
