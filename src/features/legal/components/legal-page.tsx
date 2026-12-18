import { site } from "@/lib/site";

// Change this whenever either policy changes.
export const LEGAL_UPDATED = "18 December 2026";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 lg:px-8">
      <header className="flex flex-col gap-2 border-b pb-6">
        <h1 className="type-headline-lg">{title}</h1>
        <p className="type-mono-sm text-muted-foreground">
          {site.name} · Last updated {LEGAL_UPDATED}
        </p>
      </header>
      <div className="rich-text type-body-md text-muted-foreground">
        {children}
      </div>
    </article>
  );
}

export function ContactDetails() {
  return (
    <ul>
      <li>
        Email: <a href={`mailto:${site.email}`}>{site.email}</a>
      </li>
      <li>
        Phone and WhatsApp:{" "}
        <a href={`tel:${site.phone.replaceAll(" ", "")}`}>{site.phone}</a>
      </li>
      <li>Address: {site.name}, {site.location}, Kenya</li>
    </ul>
  );
}
