const BASE = "http://localhost";

// Where to go after signing in. Only pages on this site are allowed, so a link
// like /sign-in?next=https://evil.example cannot send people elsewhere.
export function safeNext(value: string | null | undefined) {
  if (!value?.startsWith("/")) return "/";

  const url = new URL(value, BASE);
  if (url.origin !== BASE) return "/";

  return url.pathname + url.search + url.hash;
}

// Reads ?next= when a button is clicked, so pages need no Suspense for it.
export function getNext() {
  return safeNext(new URLSearchParams(window.location.search).get("next"));
}

// Adds ?next= to an auth page link, unless it would just go home.
export function withNext(path: string, next: string) {
  if (next === "/") return path;

  const [pathname, query] = path.split("?");
  const params = new URLSearchParams(query);
  params.set("next", next);

  return `${pathname}?${params}`;
}
