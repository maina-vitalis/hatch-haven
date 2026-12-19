"use client"

import Link from "next/link"
import { useSyncExternalStore } from "react"

import { Button } from "@/components/ui/button"
import { CONSENT_KEY, updateConsent } from "@/lib/consent"

function subscribe(callback: () => void) {
  window.addEventListener("consent-change", callback)
  return () => window.removeEventListener("consent-change", callback)
}

export function CookieBanner() {
  // Server snapshot is "chosen" so nothing renders until hydration.
  const hasChosen = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(CONSENT_KEY) !== null,
    () => true
  )

  if (hasChosen) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background p-4 shadow-lg"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          We use cookies to understand how visitors use our site and improve it.
          See our{" "}
          <Link href="/privacy" className="text-primary underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <Button
            variant="outline"
            className="rounded-none"
            onClick={() => updateConsent("denied")}
          >
            Decline
          </Button>
          <Button
            className="rounded-none"
            onClick={() => updateConsent("granted")}
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  )
}
