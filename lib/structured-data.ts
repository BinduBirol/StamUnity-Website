import { absoluteUrl, siteConfig } from "@/lib/site";

const organizationId = absoluteUrl("/#organization");
const websiteId = absoluteUrl("/#website");

const sameAs = Object.values(siteConfig.social).filter((url) => url.startsWith("http"));

/** schema.org Organization — describes StamUnity as a community organisation. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: siteConfig.name,
  url: siteConfig.url,
  logo: absoluteUrl("/logo.png"),
  description: siteConfig.description,
  ...(sameAs.length > 0 ? { sameAs } : {}),
};

/** schema.org WebSite — links the site to its publisher. */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  inLanguage: siteConfig.locale,
  publisher: { "@id": organizationId },
};

/** schema.org BreadcrumbList for inner pages. */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
