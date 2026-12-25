export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Schema objects are built from our own typed content only.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
