"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { authClient } from "@/lib/auth-client";
import { safeNext } from "@/lib/safe-next";

const CODE_LENGTH = 6;

export function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const next = safeNext(searchParams.get("next"));
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string>();
  const [notice, setNotice] = useState<string>();
  const [pending, setPending] = useState(false);

  async function verify(code: string) {
    setError(undefined);
    setNotice(undefined);
    setPending(true);

    const { error } = await authClient.emailOtp.verifyEmail({
      email,
      otp: code,
    });

    if (error) {
      setError(error.message ?? "That code did not work. Please try again.");
      setOtp("");
      setPending(false);
      return;
    }

    setPending(false);
    router.push(next);
    router.refresh();
  }

  async function resend() {
    setError(undefined);
    setNotice(undefined);
    setPending(true);

    const { error } = await authClient.emailOtp.sendVerificationOtp({
      email,
      type: "email-verification",
    });

    if (error) setError("We could not send a new code. Please try again.");
    else setNotice("We sent you a new code.");

    setPending(false);
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        verify(otp);
      }}
    >
      <FieldGroup>
        <Field data-invalid={!!error}>
          <FieldLabel htmlFor="otp">6-Digit Code</FieldLabel>
          <InputOTP
            id="otp"
            maxLength={CODE_LENGTH}
            value={otp}
            onChange={setOtp}
            onComplete={verify}
            disabled={pending}
            aria-invalid={!!error}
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
            Sent to {email || "your email"}. It expires in 5 minutes.
          </FieldDescription>
          <FieldError>{error}</FieldError>
          <p role="status" className="type-body-md text-success empty:hidden">
            {notice}
          </p>
        </Field>

        <Button
          type="submit"
          className="h-10 w-full"
          disabled={pending || otp.length < CODE_LENGTH}
        >
          Verify Email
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
