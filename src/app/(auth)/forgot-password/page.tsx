import type { Metadata } from "next";

import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";
import { KeepNextLink } from "@/features/auth/components/keep-next-link";

export const metadata: Metadata = {
  title: "Reset Password | Hatch Haven",
};

export default function ForgotPasswordPage() {
  return (
    <section className="flex flex-col gap-6 rounded-xl border bg-card p-6 shadow-sm lg:p-8">
      <div className="flex flex-col gap-1">
        <h1 className="type-headline-md">Reset your password</h1>
        <p className="type-body-md text-muted-foreground">
          Enter the email you signed up with and we will send you a 6-digit
          code.
        </p>
      </div>

      <ForgotPasswordForm />

      <p className="type-body-sm text-center text-muted-foreground">
        Remembered it?{" "}
        <KeepNextLink
          href="/sign-in"
          className="font-medium text-primary underline"
        >
          Back to sign in
        </KeepNextLink>
      </p>
    </section>
  );
}
