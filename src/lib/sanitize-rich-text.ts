import "server-only";

import sanitizeHtml from "sanitize-html";

import { toRichText } from "./rich-text";

// Only the formatting the editor can make. Anything else, such as scripts,
// styles, images or pasted layouts, is removed so it cannot break the page.
export function sanitizeRichText(value: string) {
  return sanitizeHtml(toRichText(value), {
    allowedTags: [
      "p",
      "br",
      "strong",
      "em",
      "u",
      "s",
      "h2",
      "h3",
      "ul",
      "ol",
      "li",
      "blockquote",
      "a",
    ],
    allowedAttributes: { a: ["href", "target", "rel"] },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", {
        target: "_blank",
        rel: "noopener noreferrer nofollow",
      }),
    },
  });
}
