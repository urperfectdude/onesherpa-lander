/**
 * JSON-LD for the landing page. Describes Simplrun as a software product
 * built on top of ERPNext for search engines.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "simplrun",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "simplrun is an AI-native admin and configuration console for ERPNext. Configure and run your ERP by describing what you want in plain language.",
    offers: {
      "@type": "Offer",
      category: "SaaS",
    },
    publisher: {
      "@type": "Organization",
      name: "simplrun",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
