// components/seo/SEOHead.tsx
//
// Next-native JSON-LD renderer. In the App Router, <title>, description, OG,
// Twitter, and canonical are emitted via each route's `export const metadata`
// (or generateMetadata). This component handles ONLY structured data — it
// renders <script type="application/ld+json"> tags that Google reads for rich
// snippets. Drop it anywhere in a page's JSX; pass the output of the
// structured-data helpers.
//
// Server Component — no "use client", no react-helmet.

type Props = {
  jsonLd?: object | object[];
};

export function SEOHead({ jsonLd }: Props) {
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  if (schemas.length === 0) return null;

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

export default SEOHead;
