export const CONSENT_KEY = "cookie-consent";

export type Consent = "granted" | "denied";

// Runs in <head> before Google Analytics loads. Consent starts denied, unless the visitor
// already chose, so returning visitors never get a flash of untracked pages.
export const consentDefaultScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}var c="denied";try{c=localStorage.getItem("${CONSENT_KEY}")==="granted"?"granted":"denied"}catch(e){}gtag("consent","default",{analytics_storage:c,ad_storage:c,ad_user_data:c,ad_personalization:c,wait_for_update:500})`;

export function updateConsent(value: Consent) {
  localStorage.setItem(CONSENT_KEY, value);
  const layer = (window.dataLayer = window.dataLayer || []);
  // Consent Mode needs the real `arguments` object, not a plain array.
  function gtag(..._args: unknown[]) {
    // biome-ignore lint/style/noArguments: gtag requires the arguments object
    layer.push(arguments);
  }
  gtag("consent", "update", {
    analytics_storage: value,
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
  });
  window.dispatchEvent(new Event("consent-change"));
}
