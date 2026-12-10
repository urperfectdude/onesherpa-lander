/**
 * JSON-LD for the landing page. Describes simplrun.ai as a software product
 * built on top of ERPNext for search engines.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "simplrun.ai",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "simplrun.ai sets up ERPNext for your business and lets your team run daily work by simply asking. Standard onboarding at little or no cost, simple per-user pricing.",
    offers: {
      "@type": "Offer",
      category: "SaaS",
    },
    publisher: {
      "@type": "Organization",
      name: "simplrun.ai",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
