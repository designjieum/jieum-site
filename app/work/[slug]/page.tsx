import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CasePage from "@/components/pages/CasePage";
import FinalCta from "@/components/sections/FinalCta";
import { cases, pageMeta, site } from "@/lib/content";
import { abs, ogImage, pageMetadata, webPageLd } from "@/lib/seo";

export const dynamicParams = false;

type C = (typeof cases)[number];
/** 설명: 운영 중/콘셉트 한 문장 + 이유 전체(160자를 넘으면 이유의 첫 문장만) */
const caseDescription = (c: C) => {
  const lead = c.live ? pageMeta.caseLive(c.name, c.industry) : pageMeta.caseConcept(c.name, c.industry);
  if (c.reason.startsWith("[")) return `${lead} 첫 화면 「${c.firstLine}」을 어떻게 설계했는지 실제 화면으로 보여드립니다.`;
  const full = `${lead} ${c.reason}`;
  if ([...full].length <= 155) return full;
  return `${lead} ${c.reason.slice(0, c.reason.indexOf(". ") + 1)}`;
};

const caseLd = (c: C) => [
  webPageLd({ path: `/work/${c.slug}/`, name: pageMeta.caseTitle(c.name, c.industry), description: caseDescription(c), image: ogImage(`work/${c.slug}`), crumbs: [{ name: "제작 사례", path: "/work/" }, { name: c.name, path: `/work/${c.slug}/` }] }),
  {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${abs(`/work/${c.slug}/`)}#work`,
    name: `${c.name} 홈페이지`,
    genre: c.live ? "업체 홈페이지" : "콘셉트 사이트",
    about: { "@type": "Thing", name: c.industry },
    description: [c.situation, c.reason].filter((t) => !t.startsWith("[")).join(" "),
    image: abs(c.thumb),
    ...(c.url ? { url: c.url } : {}),
    ...(c.region ? { locationCreated: { "@type": "Place", name: c.region } } : {}),
    creator: { "@id": `${site.url}/#organization` },
    inLanguage: "ko-KR",
    keywords: [c.industry, c.region, "홈페이지 제작"].filter(Boolean).join(", "),
  },
];

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = cases.find((x) => x.slug === slug);
  if (!c) return {};
  const title = pageMeta.caseTitle(c.name, c.industry);
  return pageMetadata({ title, description: caseDescription(c), path: `/work/${c.slug}/`, image: ogImage(`work/${c.slug}`), imageAlt: pageMeta.caseOgAlt(c.name) });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = cases.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(caseLd(c)) }} />
      <CasePage slug={slug} />
      <FinalCta />
    </main>
  );
}
