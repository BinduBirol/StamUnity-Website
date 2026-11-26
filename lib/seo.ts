import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site";

interface PageMetaInput {
  /** Page title. The root layout template appends "| StamUnity" unless `absolute` is used. */
  title: string | { absolute: string };
  description: string;
  path: string;
}

/**
 * Builds consistent per-page metadata: title, description, canonical URL,
 * Open Graph and Twitter card — unique on every page without repetition.
 */
export function buildMetadata({ title, description, path }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = typeof title === "string" ? `${title} | ${siteConfig.name}` : title.absolute;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
