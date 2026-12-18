// Shared by the editor (browser) and the server. Safe to import anywhere.

// Older descriptions are plain text. Turn their line breaks into paragraphs.
// Editor output always starts with a tag such as <p>, <h2> or <ul>.
export function toRichText(value: string) {
  if (value.trimStart().startsWith("<")) return value;

  return value
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map(
      (paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`,
    )
    .join("");
}

// The words without any formatting, for checks and short previews.
export function toPlainText(html: string) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

// A short plain summary for search results and link previews.
export function toSummary(html: string, maxLength = 160) {
  const text = toPlainText(html);
  if (text.length <= maxLength) return text;

  const cut = text.slice(0, maxLength - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")) || cut}…`;
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
