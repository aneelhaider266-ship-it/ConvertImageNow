// Shared structured-data entity references.
//
// The homepage declares the canonical WebSite and Organization entities with
// stable @id values. Tool pages reference those same @ids (isPartOf /
// publisher) instead of re-declaring disconnected entities, so search engines
// and AI systems can resolve every tool to one publisher and one website.

export const SITE_URL = "https://convertimagenow.com";
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const websiteRef = { "@id": WEBSITE_ID } as const;
export const organizationRef = { "@id": ORGANIZATION_ID } as const;

export type FaqItem = { q: string; a: string };

/** FAQPage schema. Only use with questions/answers visibly rendered on the page. */
export function faqPageSchema(faqs: readonly FaqItem[], pageUrl?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(pageUrl ? { "@id": `${pageUrl}#faq`, url: pageUrl } : {}),
    isPartOf: websiteRef,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export type BreadcrumbItem = { name: string; url: string };

export function breadcrumbSchema(items: readonly BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Entity links to spread into a tool's WebApplication/SoftwareApplication
 * schema so the tool resolves to the site and publisher entities.
 */
export function toolEntityLinks(pageUrl: string) {
  return {
    "@id": `${pageUrl}#tool`,
    isPartOf: websiteRef,
    publisher: organizationRef,
    inLanguage: "en-US",
  } as const;
}
