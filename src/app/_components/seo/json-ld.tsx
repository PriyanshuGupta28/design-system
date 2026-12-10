/** Structured data for search engines, rendered as a `<script type="application/ld+json">`. */
export function JsonLd({ data }: { data: Record<string, unknown> | readonly Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // `<` is escaped so a string in the data can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
