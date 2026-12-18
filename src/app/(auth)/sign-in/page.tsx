import { FieldSeparator } from "@/components/ui/field";
import { GoogleButton } from "@/features/auth/components/google-button";
import { SignInForm } from "@/features/auth/components/sign-in-form";

import type { Metadata } from "next";
import { KeepNextLink } from "@/features/auth/components/keep-next-link";

export const metadata: Metadata = {
  title: "Sign In | Hatch Haven",
};

export default function SignInPage() {
  return (
    <section className="flex flex-col gap-6 rounded-xl border bg-card p-6 shadow-sm lg:p-8">
      <div className="flex flex-col gap-1">
        <h1 className="type-headline-md">Sign in to your account</h1>
        <p className="type-body-md text-muted-foreground">
          Track live bird dispatches, M-Pesa receipts, and saved pedigrees.
        </p>
      </div>

      <SignInForm />

      <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
        or
      </FieldSeparator>

      <GoogleButton />

      <p className="type-body-sm text-center text-muted-foreground">
        New to Hatch Haven?{" "}
        <KeepNextLink
          href="/sign-up"
          className="font-medium text-primary underline"
        >
          Create a buyer account
        </KeepNextLink>
      </p>
    </section>
  );
}
