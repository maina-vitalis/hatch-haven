"use client";

type Handlers = {
  onSuccess: () => void;
  onCancel: () => void;
};

// Opens Paystack's payment window over the current page.
// The library is loaded only when it is needed, as it touches `window`.
export async function openPaystack(accessCode: string, handlers: Handlers) {
  const { default: PaystackPop } = await import("@paystack/inline-js");

  new PaystackPop().resumeTransaction(accessCode, {
    onSuccess: handlers.onSuccess,
    onCancel: handlers.onCancel,
    onError: handlers.onCancel,
  });
}
