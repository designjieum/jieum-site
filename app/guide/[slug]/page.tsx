import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideArticlePage from "@/components/pages/GuideArticlePage";
import FinalCta from "@/components/sections/FinalCta";
import { site } from "@/lib/content";
import { categoryLabel, getGuide, guides } from "@/lib/guides";
import { breadcrumbLd, guideLd, ogImage, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

/** 검색 결과 설명은 160자 안으로: 넘치면 문장 단위로 자른다 (본문의 답은 그대로) */
const shortDesc = (t: string) => {
  if ([...t].length <= 160) return t;
  const cut = t.lastIndexOf(". ", 158);
  return cut > 50 ? t.slice(0, cut + 1) : [...t].slice(0, 157).join("") + "…";
};

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  const title = `${g.title} | ${site.name} 가이드`;
  const path = `/guide/${g.slug}/`;
  return {
    ...pageMetadata({
      title,
      description: shortDesc(g.answer),
      path,
      image: ogImage(`guide/${g.slug}`),
      imageAlt: g.thumb.alt,
      type: "article",
      published: g.published,
      modified: g.updated,
      keywords: g.keywords,
    }),
    authors: [{ name: site.owner, url: site.url }],
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const ld = [
    ...guideLd(g),
    breadcrumbLd([
      { name: "가이드", path: "/guide/" },
      { name: categoryLabel(g.category), path: "/guide/" },
      { name: g.title, path: `/guide/${g.slug}/` },
    ]),
  ];
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <GuideArticlePage slug={slug} />
      <FinalCta />
    </main>
  );
}
