import { getPublishedPosts } from "@/features/blog/queries";
import { getSitemapProducts } from "@/features/catalog/queries";
import { categoryLabels } from "@/features/catalog/labels";
import { formatKes } from "@/lib/format";
import { toSummary } from "@/lib/rich-text";
import { absoluteUrl, siteDescription } from "@/lib/seo";
import { site } from "@/lib/site";

// A plain summary of the farm and its stock for AI assistants (llmstxt.org).
export async function GET() {
  const [products, posts] = await Promise.all([
    getSitemapProducts(),
    getPublishedPosts(),
  ]);

  const lines = [
    `# ${site.name}`,
    "",
    `> ${siteDescription}`,
    "",
    `- Location: ${site.location}, Kenya`,
    `- Phone and WhatsApp: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Hours: ${site.hours}`,
    "- Delivery: countrywide by crate. The delivery fee is agreed by phone after the order is placed. Pickup at the farm is free.",
    "- Payment: M-Pesa and card, through Paystack.",
    "- Live birds come with a 48-hour live-arrival guarantee.",
    "",
    "## Shop",
    "",
    `- [Live Birds](${absoluteUrl("/catalog?category=bird")}): fancy pigeons, peafowl, pheasants, poultry, waterfowl, parrots, turkeys, guinea fowl and cranes`,
    `- [Fertile Hatching Eggs](${absoluteUrl("/catalog?category=hatching_egg")}): priced per egg, with a minimum order`,
    `- [Coop & Feed Supplies](${absoluteUrl("/catalog?category=supply")}): feed, drinkers, nest bowls and crates`,
    "",
    "## Products",
    "",
    ...products.map((product) => {
      const stock = product.stockQty > 0 ? "in stock" : "sold out";
      const unit = product.category === "hatching_egg" ? " per egg" : "";
      return `- [${product.name}](${absoluteUrl(`/catalog/${product.slug}`)}): ${categoryLabels[product.category]}, ${formatKes(product.priceKes)}${unit}, ${stock}. ${toSummary(product.description, 200)}`;
    }),
  ];

  if (posts.length > 0) {
    lines.push(
      "",
      "## Blog",
      "",
      ...posts.map(
        (post) =>
          `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)}): ${post.excerpt}`,
      ),
    );
  }

  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
