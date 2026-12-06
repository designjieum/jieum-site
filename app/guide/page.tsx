import type { Metadata } from "next";
import GuideListPage from "@/components/pages/GuideListPage";
import FinalCta from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/content";
import { guides } from "@/lib/guides";
import { abs, ogImage, pageMetadata, webPageLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: pageMeta.guide.title,
  description: pageMeta.guide.description,
  path: "/guide/",
  image: ogImage("guide"),
  imageAlt: pageMeta.guide.title,
  keywords: pageMeta.keywords,
});

const ld = {
  ...webPageLd({ path: "/guide/", name: pageMeta.guide.title, description: pageMeta.guide.description, image: ogImage("guide"), type: "CollectionPage", crumbs: [{ name: "가이드", path: "/guide/" }] }),
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: guides.length,
    itemListElement: guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/guide/${g.slug}/`), name: g.title })),
  },
};

export default function Page() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <GuideListPage />
      <FinalCta />
    </main>
  );
}
