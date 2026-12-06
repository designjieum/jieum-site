import type { Metadata } from "next";
import FaqPage from "@/components/pages/FaqPage";
import FinalCta from "@/components/sections/FinalCta";
import { faq, pageMeta } from "@/lib/content";
import { abs, ogImage, pageMetadata, webPageLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: pageMeta.faq.title,
  description: pageMeta.faq.description,
  path: "/faq/",
  image: ogImage("faq"),
  imageAlt: pageMeta.faq.title,
  keywords: pageMeta.keywords,
});

const faqLd = {
  ...webPageLd({ path: "/faq/", name: pageMeta.faq.title, description: pageMeta.faq.description, image: ogImage("faq"), type: "FAQPage", crumbs: [{ name: "FAQ", path: "/faq/" }] }),
  mainEntity: faq.groups.flatMap((g) =>
    g.items.map((f, i) => ({
      "@type": "Question",
      name: f.q,
      url: abs(`/faq/#faq-${g.id}-${i + 1}`),
      acceptedAnswer: { "@type": "Answer", text: f.pageA ?? f.a },
    })),
  ),
};

export default function Page() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <FaqPage />
      <FinalCta />
    </main>
  );
}
