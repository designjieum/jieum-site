import type { Metadata } from "next";
import ServicePage from "@/components/pages/ServicePage";
import FinalCta from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/content";
import { ogImage, pageMetadata, webPageLd, serviceLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: pageMeta.service.title,
  description: pageMeta.service.description,
  path: "/service/",
  image: ogImage("service"),
  imageAlt: pageMeta.service.title,
  keywords: pageMeta.keywords,
});

const ld = [
  webPageLd({ path: "/service/", name: pageMeta.service.title, description: pageMeta.service.description, image: ogImage("service"), type: "WebPage", crumbs: [{ name: "서비스", path: "/service/" }] }),
  serviceLd,
];

export default function Page() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ServicePage />
      <FinalCta />
    </main>
  );
}
