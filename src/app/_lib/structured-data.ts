import { absoluteUrl, TAGLINE } from "../_config/seo";
import { SITE } from "../_config/site";

type Crumb = { name: string; path: string };

export function breadcrumbList(crumbs: readonly Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

/** Site-wide: the website and the software it documents. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: absoluteUrl("/"),
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": absoluteUrl("/#software"),
        name: SITE.name,
        alternateName: `${SITE.name} ${TAGLINE}`,
        description: SITE.description,
        url: absoluteUrl("/"),
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        programmingLanguage: "TypeScript",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        isAccessibleForFree: true,
      },
    ],
  };
}

export function componentArticle({
  title,
  description,
  path,
  group,
}: {
  title: string;
  description: string;
  path: string;
  group: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: `React ${title} component`,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl(`/og/components/${path.split("/").pop()}`),
    articleSection: group,
    inLanguage: "en",
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#software") },
    isAccessibleForFree: true,
  };
}

export function itemList({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: readonly { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: { "@id": absoluteUrl("/#website") },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  };
}
