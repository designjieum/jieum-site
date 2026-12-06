"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import SubHero from "../ui/SubHero";
import GuideCard from "../ui/GuideCard";
import GuideThumb from "../ui/GuideThumb";
import { guidePage } from "@/lib/content";
import { guideCategories, guides, type GuideCategory } from "@/lib/guides";

type Tab = "all" | GuideCategory;
const date = (d: string) => d.replaceAll("-", ".");

/* ── 1. 히어로: 서브페이지 공통 ── */
function GuideHero() {
  return <SubHero id="guide-title" eyebrow={guidePage.eyebrow} title={guidePage.title} sub={guidePage.sub} />;
}

/* ── 2. 목록: 분류 탭 + (전체일 때) 대표 글 1개를 크게, 나머지는 3열 ── */
function GuideList() {
  const tabs: { id: Tab; label: string; short: string }[] = [{ id: "all", ...guidePage.allTab }, ...guideCategories];
  const [tab, setTab] = useState<Tab>("all");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = tab === "all" ? guides : guides.filter((g) => g.category === tab);
  const [lead, ...rest] = tab === "all" ? list : [undefined, ...list];

  // 좌우 화살표로 탭 이동
  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setTab(tabs[n].id);
    refs.current[n]?.focus();
  };

  return (
    <section aria-label={guidePage.eyebrow} className="section-y bg-paper text-ink">
      <div className="container-x">
        <div className="flex flex-col gap-6 border-b border-ink/12 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div role="tablist" aria-label={guidePage.tabsLabel} className="grid grid-cols-5 gap-1 lg:flex lg:gap-2">
            {tabs.map((t, i) => {
              const on = tab === t.id;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls="guide-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setTab(t.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`h-11 whitespace-nowrap rounded-[6px] px-2 text-sm font-semibold leading-none transition-colors duration-300 ease-expo md:text-base lg:px-5 ${
                    on ? "bg-ink text-paper" : "text-ink/60 hover:bg-ink/5 hover:text-ink"
                  }`}
                >
                  <span className="lg:hidden">{t.short}</span>
                  <span className="hidden lg:inline">{t.label}</span>
                </button>
              );
            })}
          </div>
          <p className="text-sm leading-none text-ink/55">
            <span className="font-num font-semibold text-ink tabular-nums">{list.length}</span>
            {guidePage.countUnit}
          </p>
        </div>

        <div id="guide-panel" role="tabpanel" aria-label={tabs.find((t) => t.id === tab)!.label}>
          {/* 대표 글: 썸네일 7 : 글 5 */}
          {lead && (
            <article className="group relative mt-12 grid gap-8 md:mt-16 lg:grid-cols-12 lg:items-center lg:gap-12">
              <GuideThumb guide={lead} priority className="lg:col-span-7" />
              <div className="lg:col-span-5">
                <h2 className="text-[clamp(1.5rem,1.2rem+1.4vw,2.25rem)] font-bold leading-[1.3] tracking-[-0.025em] text-balance break-keep transition-colors duration-300 ease-expo group-hover:text-steel-deep">
                  <a href={`/guide/${lead.slug}/`} className="after:absolute after:inset-0 after:content-['']">
                    {lead.title}
                  </a>
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-ink/70 text-pretty break-keep md:text-lg md:leading-[1.7]">{lead.answer}</p>
                <p className="mt-8 flex items-center gap-6 text-sm leading-none text-ink/50">
                  <time dateTime={lead.updated}>{date(lead.updated)}</time>
                  <span className="inline-flex items-center gap-1 font-semibold text-steel-deep">
                    {guidePage.readMore}
                    <ArrowRight aria-hidden="true" strokeWidth={1.75} className="size-4 transition-transform duration-300 ease-expo group-hover:translate-x-1" />
                  </span>
                </p>
              </div>
            </article>
          )}

          <ul className={`grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 ${lead ? "mt-16 border-t border-ink/10 pt-16 md:mt-24 md:pt-24" : "mt-12 md:mt-16"}`}>
            {rest.map((g) =>
              g ? (
                <li key={g.slug}>
                  <GuideCard guide={g} />
                </li>
              ) : null,
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function GuideListPage() {
  return (
    <>
      <GuideHero />
      <GuideList />
    </>
  );
}
