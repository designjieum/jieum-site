import type { Metadata } from "next";
import PricePage from "@/components/pages/PricePage";
import FinalCta from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/content";
import { ogImage, pageMetadata, webPageLd, offers, abs } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: pageMeta.price.title,
  description: pageMeta.price.description,
  path: "/price/",
  image: ogImage("price"),
  imageAlt: pageMeta.price.title,
  keywords: pageMeta.keywords,
});

const ld = [
  webPageLd({ path: "/price/", name: pageMeta.price.title, description: pageMeta.price.description, image: ogImage("price"), type: "WebPage", crumbs: [{ name: "가격", path: "/price/" }] }),
  {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${abs("/price/")}#offers`,
    name: pageMeta.price.title,
    itemListElement: offers,
  },
];

export default function Page() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PricePage />
      <FinalCta joined />
    </main>
  );
}
