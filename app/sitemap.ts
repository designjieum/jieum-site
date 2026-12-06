import type { MetadataRoute } from "next";
import { cases } from "@/lib/content";
import { guides } from "@/lib/guides";
import { abs, SITE_UPDATED } from "@/lib/seo";

export const dynamic = "force-static";

/** 검색엔진에 제출하는 전체 페이지 목록 (/sitemap.xml) */
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = guides.reduce((d, g) => (g.updated > d ? g.updated : d), SITE_UPDATED);
  const pages: MetadataRoute.Sitemap = [
    { url: abs("/"), lastModified: latest, priority: 1 },
    { url: abs("/service/"), lastModified: SITE_UPDATED, priority: 0.8 },
    { url: abs("/work/"), lastModified: SITE_UPDATED, priority: 0.8 },
    { url: abs("/price/"), lastModified: SITE_UPDATED, priority: 0.9 },
    { url: abs("/faq/"), lastModified: SITE_UPDATED, priority: 0.8 },
    { url: abs("/guide/"), lastModified: latest, priority: 0.8 },
  ];
  return [
    ...pages,
    ...cases.map((c) => ({ url: abs(`/work/${c.slug}/`), lastModified: SITE_UPDATED, priority: c.live ? 0.7 : 0.5, images: [abs(c.thumb)] })),
    ...guides.map((g) => ({ url: abs(`/guide/${g.slug}/`), lastModified: g.updated, priority: 0.7, images: [abs(g.thumb.src)] })),
  ];
}
