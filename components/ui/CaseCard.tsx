import { ArrowRight } from "lucide-react";
import { caseLabels, cases } from "@/lib/content";

type Case = (typeof cases)[number];

/**
 * 제작 사례 카드: 모니터+휴대폰 목업(1:1) 위, 아래에 업종 · 업체명 · 그 사이트 첫 화면의 실제 한 줄.
 * 카드 전체가 사례 상세로 가는 링크다.
 */
export default function CaseCard({ c, priority = false, headingLevel = 2 }: { c: Case; priority?: boolean; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as const;
  return (
    <article className="group relative">
      <div className="relative aspect-square overflow-hidden rounded-[8px] bg-ink">
        <img
          src={c.thumb}
          alt={`${c.name} 홈페이지 PC·휴대폰 화면`}
          width={800}
          height={800}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="size-full object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.04]"
        />
      </div>
      <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-none text-ink/60">
        <span>{c.industry}</span>
        {c.live && (
          <>
            <span aria-hidden="true" className="h-3 w-px bg-ink/20" />
            <span className="flex items-center gap-1.5 font-medium text-steel-deep">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-steel-deep" />
              {caseLabels.live}
            </span>
          </>
        )}
      </p>
      <H className="mt-3 text-xl font-bold leading-[1.35] tracking-[-0.02em] md:text-2xl">
        <a href={`/work/${c.slug}/`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none after:rounded-[8px] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-steel-deep">
          {c.name}
        </a>
      </H>
      <p className="mt-3 line-clamp-2 text-base leading-[1.6] text-ink/70 text-pretty break-keep">「{c.firstLine}」</p>
      <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold leading-none text-steel-deep">
        {caseLabels.detail}
        <ArrowRight aria-hidden="true" strokeWidth={1.75} className="size-4 transition-transform duration-300 ease-expo group-hover:translate-x-1" />
      </p>
    </article>
  );
}
