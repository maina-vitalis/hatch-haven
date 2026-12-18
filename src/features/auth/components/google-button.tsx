"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { authClient } from "@/lib/auth-client";
import { getNext, withNext } from "@/lib/safe-next";

export function GoogleButton() {
  const [error, setError] = useState<string>();
  const [pending, setPending] = useState(false);

  async function handleClick() {
    setError(undefined);
    setPending(true);

    // On success the browser leaves for Google, so pending stays true.
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: getNext(),
      errorCallbackURL: withNext("/sign-in", getNext()),
    });

    if (error) {
      setError("Google sign-in is not available right now.");
      setPending(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Button
        variant="outline"
        className="h-10 w-full"
        disabled={pending}
        onClick={handleClick}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.2 3.5-8.8Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.2v3.1A12 12 0 0 0 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.2a12 12 0 0 0 0 10.8l4.1-3.1Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.7c1.8 0 3.3.6 4.6 1.8L20 3.1A12 12 0 0 0 1.2 6.6l4.1 3.1c.9-2.9 3.6-5 6.7-5Z"
          />
        </svg>
        Continue with Google
      </Button>
      <FieldError>{error}</FieldError>
    </div>
  );
}
