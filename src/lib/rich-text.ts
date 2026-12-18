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
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
