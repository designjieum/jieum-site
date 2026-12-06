import type { Metadata } from "next";
import { pricing, site, solution } from "./content";
import type { Guide } from "./guides";

/** 절대 주소 */
export const abs = (path: string) => new URL(path, site.url).toString();

/** 사이트 전체 공통 날짜 (sitemap lastmod, WebPage dateModified). 큰 수정 때마다 바꾼다. */
export const SITE_UPDATED = "2026-12-06";

export const OG_SIZE = { width: 1200, height: 630 };
export const ogImage = (name: string) => `/images/og/${name}.jpg`;

/**
 * 페이지 메타데이터 한 벌: 제목, 설명, canonical, OG, 트위터 카드.
 * Next는 하위 페이지의 openGraph가 상위 것을 통째로 덮어쓰므로, 공통 값을 매번 함께 넣는다.
 */
export function pageMetadata(o: {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
  type?: "website" | "article";
  published?: string;
  modified?: string;
  keywords?: string[];
}): Metadata {
  const images = [{ url: o.image, ...OG_SIZE, alt: o.imageAlt, type: "image/jpeg" }];
  return {
    title: o.title,
    description: o.description,
    keywords: o.keywords,
    alternates: { canonical: o.path },
    openGraph: {
      type: o.type ?? "website",
      locale: "ko_KR",
      siteName: site.name,
      url: o.path,
      title: o.title,
      description: o.description,
      images,
      ...(o.type === "article" ? { publishedTime: o.published, modifiedTime: o.modified, authors: [site.owner] } : {}),
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [{ url: o.image, alt: o.imageAlt }] },
  };
}

/** 구조화 데이터용 국제 전화번호 (0507-… → +82-507-…) */
const intlPhone = "+82-" + site.phone.replace(/^0/, "");

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;
const OWNER_ID = `${site.url}/#owner`;

/** 사이트 운영 주체 (다른 구조화 데이터에서 @id로 가리킨다) */
export const organization = { "@id": ORG_ID };

/** 가격표 → Offer 목록 (VAT 포함 정찰제) */
export const offers = pricing.plans.map((p) => ({
  "@type": "Offer",
  name: `홈페이지 제작 ${p.name}`,
  price: String(Number(p.price) * 10000),
  priceCurrency: "KRW",
  priceSpecification: { "@type": "PriceSpecification", price: Number(p.price) * 10000, priceCurrency: "KRW", valueAddedTaxIncluded: true },
  description: p.rows.map(([k, v]) => `${k}: ${v}`).join(" / "),
  availability: "https://schema.org/InStock",
  url: abs("/price/"),
  seller: { "@id": ORG_ID },
}));

/** 모든 페이지에 들어가는 업체 · 대표 · 웹사이트 정보 (layout에서 한 번) */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG_ID,
      name: site.name,
      alternateName: ["Design Jieum", "designjieum"],
      description: site.description,
      slogan: "홈페이지 보고 고객이 연락해요.",
      url: site.url,
      logo: { "@type": "ImageObject", url: abs(site.logo) },
      image: abs(ogImage("home")),
      telephone: intlPhone,
      email: site.email,
      founder: { "@id": OWNER_ID },
      taxID: site.businessNumber,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        addressCountry: site.address.country,
      },
      areaServed: { "@type": "Country", name: "대한민국" },
      priceRange: "₩330,000~₩770,000",
      currenciesAccepted: "KRW",
      sameAs: [site.blog.href, site.talkUrl],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: intlPhone,
        email: site.email,
        contactType: "customer service",
        availableLanguage: "Korean",
        hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "22:00" },
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "09:00",
        closes: "22:00",
      },
      knowsAbout: ["홈페이지 제작", "랜딩페이지 제작", "반응형 웹사이트", "카피라이팅", "네이버 검색 등록", "구글 검색 등록", "검색엔진 최적화(SEO)", "AI 검색 최적화(GEO)"],
      hasOfferCatalog: { "@type": "OfferCatalog", name: "홈페이지 제작 가격표", itemListElement: offers },
    },
    {
      "@type": "Person",
      "@id": OWNER_ID,
      name: site.owner,
      jobTitle: `${site.name} 대표`,
      worksFor: { "@id": ORG_ID },
      url: site.url,
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      name: site.name,
      url: site.url,
      description: site.description,
      inLanguage: "ko-KR",
      publisher: { "@id": ORG_ID },
    },
  ],
};

/** 페이지 단위 WebPage (+ 이동 경로). type은 CollectionPage, FAQPage 등 */
export const webPageLd = (o: { path: string; name: string; description: string; image?: string; type?: string; crumbs?: { name: string; path: string }[] }) => ({
  "@context": "https://schema.org",
  "@type": o.type ?? "WebPage",
  "@id": `${abs(o.path)}#webpage`,
  url: abs(o.path),
  name: o.name,
  description: o.description,
  inLanguage: "ko-KR",
  isPartOf: { "@id": SITE_ID },
  about: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
  dateModified: SITE_UPDATED,
  ...(o.image ? { primaryImageOfPage: { "@type": "ImageObject", url: abs(o.image), ...OG_SIZE } } : {}),
  ...(o.crumbs ? { breadcrumb: breadcrumbLd(o.crumbs) } : {}),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "홈", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

/** 서비스 페이지: 33만원 안에 들어 있는 10가지를 하나의 Service로 */
export const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${abs("/service/")}#service`,
  name: "업체 홈페이지 제작",
  serviceType: "홈페이지 제작",
  description: solution.includes.map((i) => `${i.title}: ${i.text}`).join(" "),
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "대한민국" },
  offers,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "포함 항목",
    itemListElement: solution.includes.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i.title.replace(/⁠/g, ""), description: i.text } })),
  },
};

export const guideLd = (g: Guide) => [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${abs(`/guide/${g.slug}/`)}#article`,
    headline: g.title,
    description: g.answer,
    abstract: g.answer,
    keywords: g.keywords.join(", "),
    inLanguage: "ko-KR",
    datePublished: g.published,
    dateModified: g.updated,
    mainEntityOfPage: abs(`/guide/${g.slug}/`),
    image: { "@type": "ImageObject", url: abs(ogImage(`guide/${g.slug}`)), ...OG_SIZE },
    author: { "@id": OWNER_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];
