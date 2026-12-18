import { site } from "./site";

// The address search engines and AI tools should use for every page.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.hatchhavenacres.com"
).replace(/\/$/, "");

// Only the live site may appear in search results. Staging, previews and your
// computer tell every crawler to stay away. Set SITE_INDEXABLE=true at launch.
export const isIndexable = process.env.SITE_INDEXABLE === "true";

export const siteDescription = `Pedigreed fancy birds, fertile hatching eggs and aviary supplies from our farm in ${site.location}. Delivered across Kenya or collected at the farm.`;

export function absoluteUrl(path: string) {
  return path.startsWith("http") ? path : `${siteUrl}${path}`;
}

// Who we are, for Google's knowledge panel and AI answers.
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#business`,
  name: site.name,
  url: siteUrl,
  logo: absoluteUrl("/logo.png"),
  image: absoluteUrl("/logo.png"),
  description: siteDescription,
  telephone: site.phone.replaceAll(" ", ""),
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.town,
    addressRegion: "Laikipia County",
    addressCountry: "KE",
  },
  areaServed: { "@type": "Country", name: "Kenya" },
  // Keep in step with site.hours.
  openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-16:00"],
  sameAs: site.social.map((link) => link.href),
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: siteUrl,
  publisher: { "@id": `${siteUrl}/#business` },
};
