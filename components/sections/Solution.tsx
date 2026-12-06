"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Code,
  ImageUp,
  LayoutTemplate,
  MapPin,
  Phone,
  Search,
  Share2,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { solution } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const num = (i: number) => String(i + 1).padStart(2, "0");
const b = solution.bento;

/* ── 타일 안의 작은 그림 (장식) ───────────────────────────── */

/** 01 인터뷰: 메모 3줄, 마지막 줄에 형광 밑줄 */
function MemoArt() {
  return (
    <div aria-hidden="true" className="w-full max-w-[320px] rounded-[8px] border border-ink/10 bg-paper p-6 shadow-[0_16px_32px_-24px_var(--color-ink)]">
      <p className="text-sm font-bold leading-none">{b.memoTitle}</p>
      <ul className="mt-4 space-y-3">
        {b.memoLines.map((line, i) => (
          <li key={line} className="flex items-center gap-2 text-sm leading-none text-ink/70">
            <Check strokeWidth={1.75} className="size-4 shrink-0 text-steel-deep" />
            <span className={`relative isolate ${i === 2 ? "font-semibold text-ink" : ""}`}>
              {line}
              {i === 2 && <span data-memo-hl className="absolute inset-x-[-2px] -bottom-1 -z-10 h-[8px] origin-left bg-steel/40" />}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 02 카피: 흔한 말에 줄이 그어지고 아래에 우리 말 */
function CopyArt() {
  return (
    <div aria-hidden="true" className="space-y-2">
      <p className="relative inline-block text-base leading-none text-ink/45">
        {b.copyBefore}
        <span data-strike className="absolute inset-x-[-2px] top-1/2 h-[2px] origin-left bg-steel-deep" />
      </p>
      <p className="text-base font-bold leading-none text-ink">{b.copyAfter}</p>
    </div>
  );
}

/** 06 버튼: 엄지 자리의 버튼 3개 */
function ButtonsArt() {
  const icons = [Phone, CalendarCheck, MapPin];
  return (
    <div aria-hidden="true" className="grid w-full max-w-[360px] grid-cols-3 gap-2">
      {b.buttons.map((label, i) => {
        const Icon = icons[i];
        return (
          <span
            key={label}
            className={`flex h-12 items-center justify-center gap-1.5 rounded-[8px] text-sm font-bold leading-none ${i === 0 ? "bg-steel text-ink" : "border border-ink/12 bg-paper text-ink"}`}
          >
            <Icon strokeWidth={1.75} className="size-4" />
            {label}
          </span>
        );
      })}
    </div>
  );
}

/** 07 검색: 검색창 + 첫 결과 */
function SearchArt() {
  return (
    <div aria-hidden="true" className="w-full max-w-[360px]">
      <div className="flex h-12 items-center gap-2 rounded-full border border-ink/12 bg-paper px-4">
        <Search strokeWidth={1.75} className="size-4 text-ink/50" />
        <span className="text-sm font-semibold leading-none">{b.searchQuery}</span>
      </div>
      <div className="mt-3 flex items-center gap-2 px-4">
        <span className="size-2 shrink-0 rounded-full bg-steel-deep" />
        <span className="text-sm leading-none text-steel-deep">{b.searchResult}</span>
      </div>
    </div>
  );
}

/** 10 수정 3회: 세 단계 체크 */
function ReviseArt() {
  return (
    <ol aria-hidden="true" className="flex w-full max-w-[360px] items-center">
      {b.revise.map((label, i) => (
        <li key={label} className="flex flex-1 items-center last:flex-none">
          <span className="flex flex-col items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-full bg-steel-deep text-paper">
              <Check strokeWidth={2} className="size-4" />
            </span>
            <span className="whitespace-nowrap text-xs leading-none text-ink/60">{label}</span>
          </span>
          {i < b.revise.length - 1 && <span className="mx-2 mb-6 h-px flex-1 bg-ink/15" />}
        </li>
      ))}
    </ol>
  );
}

/* ── 타일 구성: includes 순서와 같다 ──────────────────────── */
type Tile = { span: string; art?: () => React.ReactElement; Icon?: LucideIcon };
const TILES: Tile[] = [
  { span: "md:col-span-2 lg:row-span-2", art: MemoArt },
  { span: "", art: CopyArt },
  { span: "", Icon: LayoutTemplate },
  { span: "", Icon: Code },
  { span: "", Icon: Smartphone },
  { span: "md:col-span-2", art: ButtonsArt },
  { span: "md:col-span-2", art: SearchArt },
  { span: "", Icon: Share2 },
  { span: "", Icon: ImageUp },
  { span: "md:col-span-2", art: ReviseArt },
];

/** 홈: 33만원 안에 들어 있는 것 (벤토 10칸, 한 장의 판을 가는 선으로 나눈다) */
export default function Solution() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 타일: 가볍게 차례로 나타난다
        gsap.from("[data-tile]", {
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.05,
          scrollTrigger: { trigger: "[data-bento]", start: "top 80%", once: true },
        });
        // 주연: 인터뷰 메모의 형광 밑줄, 흔한 말에 줄 긋기
        gsap.from("[data-memo-hl], [data-strike]", {
          scaleX: 0,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.3,
          delay: 0.4,
          scrollTrigger: { trigger: "[data-bento]", start: "top 70%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="solution-title" className="section-y bg-[color-mix(in_oklab,var(--color-paper)_93%,var(--color-ink))] text-ink">
      <div className="container-x">
        {/* 머리: 왼쪽 제목, 오른쪽 안심 문구 */}
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-16">
          <h2 id="solution-title" className="text-title font-bold text-balance break-keep">
            {solution.includesTitle}
          </h2>
          <div>
            {solution.assure.map((line) => (
              <p key={line} className="text-lg font-semibold leading-[1.6] tracking-[-0.01em] text-pretty break-keep md:text-xl md:leading-[1.5]">
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* 벤토: 한 장의 판을 1px 선으로 나눈다 (gap-px + 선 색 배경) */}
        <ol
          data-bento
          aria-label={solution.bento.label}
          className="mt-12 grid gap-px overflow-hidden rounded-[8px] border border-ink/10 bg-ink/10 md:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {solution.includes.map((item, i) => {
            const t = TILES[i];
            const Art = t.art;
            const big = i === 0;
            return (
              <li
                key={item.title}
                data-tile
                className={`flex flex-col gap-6 bg-paper p-6 md:p-8 ${t.span} ${big ? "lg:justify-between" : ""}`}
              >
                <div className="flex h-6 items-center justify-between gap-4">
                  <span className="font-num text-sm font-semibold leading-none text-steel-deep tabular-nums">{num(i)}</span>
                  {t.Icon && <t.Icon aria-hidden="true" strokeWidth={1.5} className="size-6 text-ink/70" />}
                </div>
                {Art && (
                  <div className={big ? "flex flex-1 items-center py-4" : ""}>
                    <Art />
                  </div>
                )}
                <div className={Art || big ? "" : "mt-auto"}>
                  <h3 className={`font-bold tracking-[-0.02em] text-balance break-keep ${big ? "text-2xl leading-[1.3] md:text-[1.953rem]" : "text-lg leading-[1.4]"}`}>
                    {item.title}
                  </h3>
                  <p className={`mt-2 text-ink/70 text-pretty break-keep ${big ? "max-w-[24em] text-base leading-[1.7] md:text-lg md:leading-[1.6]" : "text-sm leading-[1.6] md:text-base md:leading-[1.6]"}`}>
                    {item.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm leading-[1.6] text-ink/60 text-pretty">{solution.includesFoot}</p>
          <a
            href={solution.more.href}
            className="group inline-flex min-h-11 items-center gap-2 self-start text-base font-semibold leading-none text-steel-deep transition-colors duration-300 ease-expo hover:text-ink"
          >
            {solution.more.label}
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4 transition-transform duration-300 ease-expo group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
