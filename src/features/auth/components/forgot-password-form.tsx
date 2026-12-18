"use client";

import { useState } from "react";
import { z } from "zod";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

import { newPasswordSchema } from "../schemas";
import { KeepNextLink } from "./keep-next-link";
import { PasswordInput } from "./password-input";

const CODE_LENGTH = 6;

type Errors = {
  email?: string[];
  otp?: string[];
  password?: string[];
  confirmPassword?: string[];
  form?: string;
};

export function ForgotPasswordForm() {
  const [step, setStep] = useState<"email" | "reset" | "done">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);

  async function sendCode(address: string) {
    setPending(true);
    const { error } = await authClient.emailOtp.requestPasswordReset({
      email: address,
    });
    setPending(false);

    return !error;
  }

  async function handleEmail(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = z
      .email("Enter a valid email address.")
      .safeParse(new FormData(event.currentTarget).get("email"));

    if (!address.success) {
      setErrors({ email: [address.error.issues[0].message] });
      return;
    }

    setErrors({});

    if (!(await sendCode(address.data))) {
      setErrors({ form: "We could not send a code. Please try again." });
      return;
    }

    setEmail(address.data);
    setStep("reset");
  }

  async function handleReset(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = newPasswordSchema.safeParse({
      ...Object.fromEntries(new FormData(event.currentTarget)),
      otp,
    });

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});
    setNotice("");
    setPending(true);

    const { error } = await authClient.emailOtp.resetPassword({
      email,
      otp: result.data.otp,
      password: result.data.password,
    });

    setPending(false);

    if (error) {
      setOtp("");
      setErrors({
        form: error.message ?? "That code did not work. Please try again.",
      });
      return;
    }

    setStep("done");
  }

  async function resend() {
    setErrors({});
    setNotice(
      (await sendCode(email))
        ? "We sent you a new code."
        : "We could not send a new code. Please try again.",
    );
  }

  if (step === "done") {
    return (
      <div className="flex flex-col gap-4">
        <p role="status" className="type-body-md">
          Your password has been changed. You have been signed out on your other
          devices.
        </p>
        <KeepNextLink
          href="/sign-in"
          className={cn(buttonVariants(), "h-10 w-full")}
        >
          Sign In
        </KeepNextLink>
      </div>
    );
  }

  if (step === "email") {
    return (
      <form method="post" noValidate onSubmit={handleEmail}>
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
          <FieldError>{errors.form}</FieldError>
          <Button type="submit" className="h-10 w-full" disabled={pending}>
            {pending ? "Sending…" : "Send Reset Code"}
          </Button>
        </FieldGroup>
      </form>
    );
  }

  return (
    <form method="post" noValidate onSubmit={handleReset}>
      <FieldGroup>
        <Field data-invalid={!!errors.otp}>
          <FieldLabel htmlFor="otp">6-Digit Code</FieldLabel>
          <InputOTP
            id="otp"
            maxLength={CODE_LENGTH}
            value={otp}
            onChange={setOtp}
            disabled={pending}
            aria-invalid={!!errors.otp}
          >
            <InputOTPGroup className="w-full">
              {Array.from({ length: CODE_LENGTH }, (_, index) => (
                <InputOTPSlot
                  key={index}
                  index={index}
                  className="type-mono-md h-12 flex-1"
                />
              ))}
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            If {email} has an account, we sent it a code. It expires in 5
            minutes.
          </FieldDescription>
          <FieldError>{errors.otp?.[0]}</FieldError>
        </Field>

        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">New Password</FieldLabel>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
          />
          <FieldError>{errors.password?.[0]}</FieldError>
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

        <FieldError>{errors.form}</FieldError>
        <p role="status" className="type-body-md text-success empty:hidden">
          {notice}
        </p>

        <Button type="submit" className="h-10 w-full" disabled={pending}>
          {pending ? "Saving…" : "Set New Password"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="h-10 w-full"
          disabled={pending}
          onClick={resend}
        >
          Send a New Code
        </Button>
      </FieldGroup>
    </form>
  );
}
