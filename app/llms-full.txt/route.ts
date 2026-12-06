import { cases, site } from "@/lib/content";
import type { GuideBlock } from "@/lib/guides";
import { guides } from "@/lib/guides";
import { abs, SITE_UPDATED } from "@/lib/seo";

export const dynamic = "force-static";

/** AI가 인용할 수 있는 전체 본문 (/llms-full.txt): 가이드 글 전문 + 사례별 설명. 요약본은 /llms.txt */
const block = (b: GuideBlock): string[] => {
  switch (b.type) {
    case "h2": return ["", `### ${b.text}`];
    case "p": return [b.text];
    case "list": return b.items.map((i) => `- ${i}`);
    case "steps": return b.items.map((s, i) => `${i + 1}. ${s.title} ${s.text}`);
    case "table": return [b.caption, `| ${b.head.join(" | ")} |`, `|${b.head.map(() => "---").join("|")}|`, ...b.rows.map((r) => `| ${r.join(" | ")} |`)];
    case "note": return [`> ${b.title ? `${b.title}: ` : ""}${b.text}`];
    case "check": return [b.title, ...b.items.map((i) => `- [ ] ${i}`)];
    case "link": return [`관련 글: [${b.label}](${abs(b.href)})`];
  }
};

export function GET() {
  const lines = [
    `# ${site.name} 전체 본문`,
    "",
    `> ${site.description}`,
    "",
    `최종 수정: ${SITE_UPDATED} · 요약본: ${abs("/llms.txt")} · 문의: ${site.phone}, ${site.email}`,
    "",
    "## 사장님 가이드 전문",
    ...guides.flatMap((g) => [
      "",
      `## ${g.title}`,
      `주소: ${abs(`/guide/${g.slug}/`)} · 작성: ${site.owner}(${site.name} 대표) · 게시 ${g.published} · 수정 ${g.updated}`,
      "",
      `핵심 답: ${g.answer}`,
      ...g.body.flatMap(block),
      "",
      "### 자주 묻는 질문",
      ...g.faq.flatMap((f) => [`Q. ${f.q}`, `A. ${f.a}`]),
    ]),
    "",
    "## 제작 사례 상세",
    ...cases.flatMap((c) => [
      "",
      `### ${c.name} (${c.industry}${c.region ? `, ${c.region}` : ""}) · ${c.live ? "운영 중인 고객 홈페이지" : "콘셉트 사이트"}`,
      `주소: ${abs(`/work/${c.slug}/`)}${c.url ? ` · 사이트: ${c.url}` : ""}`,
      `첫 화면 문구: ${c.firstLine}`,
      ...(c.situation.startsWith("[") ? [] : [`${c.live ? "의뢰 당시 상황" : "기획 배경"}: ${c.situation}`]),
      ...(c.reason.startsWith("[") ? [] : [`${c.live ? "인터뷰에서 찾은 이유" : "이 업종 손님이 연락하는 이유"}: ${c.reason}`]),
      ...c.notes.map((n: { title: string; text: string }) => `- ${n.title} ${n.text}`),
    ]),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
