import type { Metadata } from "next";
import WorkPage from "@/components/pages/WorkPage";
import FinalCta from "@/components/sections/FinalCta";
import { cases, pageMeta } from "@/lib/content";
import { abs, ogImage, pageMetadata, webPageLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: pageMeta.work.title,
  description: pageMeta.work.description,
  path: "/work/",
  image: ogImage("work"),
  imageAlt: pageMeta.work.title,
  keywords: pageMeta.keywords,
});

const ld = [
  webPageLd({ path: "/work/", name: pageMeta.work.title, description: pageMeta.work.description, image: ogImage("work"), type: "CollectionPage", crumbs: [{ name: "제작 사례", path: "/work/" }] }),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: pageMeta.work.title,
    numberOfItems: cases.length,
    itemListElement: cases.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/work/${c.slug}/`), name: `${c.name} (${c.industry})` })),
  },
];

export default function Page() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <WorkPage />
      <FinalCta />
    </main>
  );
}
