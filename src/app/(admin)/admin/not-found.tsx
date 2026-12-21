import Link from "next/link";

import { Button } from "@/components/ui/button";

// Inside the admin layout, e.g. editing a product or post that was deleted.
export default function AdminNotFound() {
  return (
    <div className="flex w-full flex-col items-start gap-4 p-4 sm:p-6 lg:p-8">
      <p className="type-mono-md border bg-muted px-2 py-1 text-muted-foreground">
        Error 404
      </p>
      <h1 className="type-headline-lg">Not Found</h1>
      <p className="type-body-lg max-w-xl text-muted-foreground">
        This page does not exist, or what it showed has been deleted.
      </p>
      <Button nativeButton={false} render={<Link href="/admin/dashboard" />}>
        Back to Dashboard
      </Button>
    </div>
  );
}
