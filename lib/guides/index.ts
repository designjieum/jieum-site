import type { Guide, GuideCategory } from "./types";
import g1 from "./01-naver-place-vs-homepage";
import g2 from "./02-why-no-calls";
import g3 from "./03-monthly-fee-cost";
import g4 from "./04-show-up-in-search";
import g5 from "./05-ai-search-briefing";
import g6 from "./06-no-photos";
import g7 from "./07-domain-ownership";
import g8 from "./08-first-screen-three-things";
import g9 from "./09-before-ordering";
import g10 from "./10-show-price";
import g11 from "./11-service-trade-homepage";

export type { Guide, GuideBlock, GuideCategory } from "./types";

/** 새 글은 파일을 만들고 여기에 추가한다. 목록은 최신 글이 먼저 (같은 날이면 번호 순) */
export const guides: Guide[] = [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11].sort(
  (a, b) => b.published.localeCompare(a.published) || a.no - b.no,
);

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);

/** 분류: label은 목록 탭, short는 좁은 화면 탭 */
export const guideCategories: { id: GuideCategory; label: string; short: string }[] = [
  { id: "start", label: "시작하기", short: "시작" },
  { id: "contact", label: "고객 연락", short: "연락" },
  { id: "cost", label: "비용·소유", short: "비용" },
  { id: "search", label: "검색·AI", short: "검색" },
];

export const categoryLabel = (id: GuideCategory) => guideCategories.find((c) => c.id === id)!.label;
