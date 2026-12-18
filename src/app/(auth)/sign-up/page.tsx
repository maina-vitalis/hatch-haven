import Link from "next/link";
import type { Metadata } from "next";

import { FieldSeparator } from "@/components/ui/field";
import { GoogleButton } from "@/features/auth/components/google-button";
import { SignUpForm } from "@/features/auth/components/sign-up-form";
import { KeepNextLink } from "@/features/auth/components/keep-next-link";

export const metadata: Metadata = {
  title: "Create Account",
};

export default function SignUpPage() {
  return (
    <section className="flex flex-col gap-6 rounded-xl border bg-card p-6 shadow-sm lg:p-8">
      <div className="flex flex-col gap-1">
        <h1 className="type-headline-md">Create your buyer account</h1>
        <p className="type-body-md text-muted-foreground">
          Reserve birds, order hatching eggs, and follow every delivery.
        </p>
      </div>

      <SignUpForm />

      <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
        or
      </FieldSeparator>

      <GoogleButton />

      <p className="type-body-sm text-center text-muted-foreground">
        Already have an account?{" "}
        <KeepNextLink
          href="/sign-in"
          className="font-medium text-primary underline"
        >
          Sign in
        </KeepNextLink>
      </p>
      <p className="type-body-sm text-center text-muted-foreground">
        By continuing, you agree to our{" "}
        <Link href="/terms" className="underline hover:text-primary">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline hover:text-primary">
          Privacy Policy
        </Link>
        .
      </p>
    </section>
  );
}
