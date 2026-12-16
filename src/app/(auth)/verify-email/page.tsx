import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { VerifyEmailForm } from "@/features/auth/components/verify-email-form";

export const metadata: Metadata = {
  title: "Verify Email | Hatch Haven",
};

export default function VerifyEmailPage() {
  return (
    <section className="flex flex-col gap-6 rounded-xl border bg-card p-6 shadow-sm lg:p-8">
      <div className="flex flex-col gap-1">
        <h1 className="type-headline-md">Check your email</h1>
        <p className="type-body-md text-muted-foreground">
          Enter the code we sent you to finish setting up your account.
        </p>
      </div>

      <Suspense fallback={<Skeleton className="h-56 w-full" />}>
        <VerifyEmailForm />
      </Suspense>
    </section>
  );
}
