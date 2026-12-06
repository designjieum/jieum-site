import { ArrowRight } from "lucide-react";
import GuideThumb from "./GuideThumb";
import { guidePage } from "@/lib/content";
import type { Guide } from "@/lib/guides";

const date = (d: string) => d.replaceAll("-", ".");

/** 가이드 카드: 썸네일 → 질문 제목 → 한 줄 답 미리보기 → 날짜 */
export default function GuideCard({ guide, tone = "light", headingLevel = 2 }: { guide: Guide; tone?: "light" | "dark"; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const sub = tone === "light" ? "text-ink/65" : "text-paper/65";
  const meta = tone === "light" ? "text-ink/50" : "text-paper/50";
  return (
    <article className="group relative flex h-full flex-col">
      <GuideThumb guide={guide} />
      <H className="mt-6 text-xl font-bold leading-[1.4] tracking-[-0.02em] text-balance break-keep transition-colors duration-300 ease-expo group-hover:text-steel-deep md:text-[1.375rem]">
        {/* 카드 전체가 눌리도록 링크를 넓힌다 */}
        <a href={`/guide/${guide.slug}/`} className="after:absolute after:inset-0 after:content-['']">
          {guide.title}
        </a>
      </H>
      <p className={`mt-3 line-clamp-3 text-base leading-[1.7] text-pretty break-keep ${sub}`}>{guide.answer}</p>
      <p className={`mt-auto flex items-center justify-between pt-6 text-sm leading-none ${meta}`}>
        <time dateTime={guide.updated}>{date(guide.updated)}</time>
        <span className="inline-flex items-center gap-1 font-semibold text-steel-deep">
          {guidePage.readMore}
          <ArrowRight aria-hidden="true" strokeWidth={1.75} className="size-4 transition-transform duration-300 ease-expo group-hover:translate-x-1" />
        </span>
      </p>
    </article>
  );
}
