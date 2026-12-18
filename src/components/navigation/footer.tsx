import Link from "next/link";

import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="type-body-sm mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-6 text-muted-foreground sm:flex-row sm:justify-between lg:px-8">
        <div className="flex flex-col gap-1">
          <p>
            {site.name} · {site.location}
          </p>
          <p>{site.hours}</p>
          <p>48-Hour Live-Arrival Guarantee</p>
          <a
            href={`tel:${site.phone.replaceAll(" ", "")}`}
            className="inline-flex min-h-6 items-center self-start hover:text-primary"
          >
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="inline-flex min-h-6 items-center self-start hover:text-primary">
            {site.email}
          </a>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <ul className="flex gap-4">
            {site.social.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-6 items-center self-start hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex gap-4">
            <li>
              <Link
                href="/privacy"
                className="inline-flex min-h-6 items-center hover:text-primary"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="inline-flex min-h-6 items-center hover:text-primary"
              >
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
