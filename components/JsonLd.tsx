// Renders one or more JSON-LD objects into a single script tag. Search engines
// and AI answer engines (Google, Bing, ChatGPT, Perplexity) read this to
// understand the business, prices and FAQs without guessing from page copy.
export default function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      // Content is generated from typed local data, never user input.
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
