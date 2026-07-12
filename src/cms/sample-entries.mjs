// Sample content for the local preview only — never published. Keep one
// kitchen-sink entry per collection (first in the list) so the stylesheet is
// exercised against everything real entries can contain.
export const sampleEntries = {
  blog: [
    {
      slug: "sample-entry",
      title: "A sample entry with every content shape",
      summary:
        "Kitchen-sink entry used only by the local preview to exercise the stylesheet.",
      published_at: "2026-07-01T00:00:00Z",
      content: `Opening paragraph with a [link](https://example.com), some **bold text**, *italics*, and \`inline code\`. Real entries are written in Markdown and rendered to HTML by aeo.press.

## A second-level heading

Body copy under an h2. Lists:

- An unordered list item
- Another item with a [link](https://example.com)

1. An ordered list item
2. A second step

### A third-level heading

> A blockquote — should read as an aside, visually distinct from body copy.

\`\`\`js
// A code block
const answer = "engine";
\`\`\`

| Column A | Column B |
| -------- | -------- |
| Cell     | Cell     |
| Cell     | Cell     |

![A placeholder image](https://placehold.co/800x400)

A closing paragraph after the image.`,
    },
    {
      slug: "shipping-the-answer-layer",
      title: "Shipping the answer layer",
      summary: "How published entries become answer-engine pages.",
      published_at: "2026-06-18T00:00:00Z",
      content: "Shorter body so the index preview shows variety.",
    },
    {
      slug: "a-third-entry",
      title: "A third entry",
      summary: "",
      published_at: "2026-06-02T00:00:00Z",
      content: "An entry without a summary, so that state is previewed too.",
    },
  ],
};
