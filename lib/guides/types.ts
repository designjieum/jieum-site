/**
 * 사장님 가이드 글 데이터 형식.
 * AI 검색이 인용하기 쉽도록: 제목은 질문, answer는 첫 문단에서 바로 답, 소제목도 질문형, 끝에 글 전용 FAQ.
 */
export type GuideBlock =
  | { type: "h2"; text: string; id: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  /** 순서가 있는 단계: 굵은 제목 + 설명 */
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  /** 강조 상자 (한 줄 결론, 주의할 점) */
  | { type: "note"; title?: string; text: string }
  /** 직접 확인해 볼 체크리스트 */
  | { type: "check"; title: string; items: string[] }
  /** 사이트 안 다른 글이나 페이지로 보내는 링크 */
  | { type: "link"; label: string; href: string };

export type GuideCategory = "start" | "contact" | "cost" | "search";

export type Guide = {
  /** 주소: /guide/{slug}/ (영문 소문자) */
  slug: string;
  /** 글 번호 (썸네일 표기용) */
  no: number;
  category: GuideCategory;
  /** 검색하는 질문 그대로의 제목 */
  title: string;
  /** 목록 · meta description · 첫 문단 위 「한 줄 답」에 쓰는 2~3문장 답 */
  answer: string;
  /** 검색 키워드 (meta keywords · JSON-LD) */
  keywords: string[];
  published: string;
  updated: string;
  /** 썸네일 오브제 이미지 (투명 배경 3D 오브제, images.md 참고) */
  thumb: { src: string; alt: string; note: string };
  body: GuideBlock[];
  faq: { q: string; a: string }[];
  /** 함께 읽으면 좋은 글 slug */
  related: string[];
};
