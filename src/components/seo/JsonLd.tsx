import type { Thing, WithContext } from "schema-dts";

/** Renders JSON-LD structured data. */
export function JsonLd<T extends Thing>({ data }: { data: WithContext<T> }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD is trusted, generated server-side from typed data.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
