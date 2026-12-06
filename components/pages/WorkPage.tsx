"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import CaseCard from "../ui/CaseCard";
import SubHero from "../ui/SubHero";
import { caseGroups, caseLabels, cases, workPage } from "@/lib/content";

/* ── 1. 히어로: 서브페이지 공통 (SubHero) ── */
function WorkHero() {
  return <SubHero id="work-title" eyebrow={workPage.eyebrow} title={workPage.title} sub={workPage.sub} />;
}

/* ── 2. 사례 목록: 업종 탭 + 목업 카드 (전체 탭에서는 앞 두 개를 크게). 더 보기 없이 전부 보여준다. ── */
type Group = (typeof caseGroups)[number]["id"];
function CaseGrid() {
  const [tab, setTab] = useState<Group>("all");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = tab === "all" ? cases : cases.filter((c) => c.group === tab);
  const count = (id: Group) => (id === "all" ? cases.length : cases.filter((c) => c.group === id).length);
  const select = (i: number) => {
    setTab(caseGroups[i].id);
    const el = refs.current[i];
    el?.focus();
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    select((i + (e.key === "ArrowRight" ? 1 : -1) + caseGroups.length) % caseGroups.length);
  };
  return (
    <section aria-label={workPage.eyebrow} className="section-y bg-paper text-ink">
      <div className="container-x">
        <div className="flex flex-col gap-6 border-b border-ink/12 pb-6">
          {/* 1023px 이하: 탭이 많아 가로로 밀어서 보는 스크롤 탭. 1024px 이상: 줄바꿈 */}
          <div className="-mx-6 overflow-x-auto px-6 [scrollbar-width:none] md:-mx-10 md:px-10 lg:mx-0 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
            <div role="tablist" aria-label={caseLabels.tabsLabel} className="flex w-max gap-2 lg:w-auto lg:flex-wrap">
              {caseGroups.map((t, i) => {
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
                    aria-controls="case-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setTab(t.id)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={`flex h-11 items-center gap-1.5 whitespace-nowrap rounded-[6px] px-4 text-sm font-semibold leading-none transition-colors duration-300 ease-expo md:text-base ${
                      on ? "bg-ink text-paper" : "bg-ink/[0.04] text-ink/65 hover:bg-ink/[0.08] hover:text-ink"
                    }`}
                  >
                    {t.label}
                    <span className={`font-num text-xs tabular-nums ${on ? "text-paper/60" : "text-ink/40"}`}>{count(t.id)}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <p className="text-sm leading-none text-ink/55">
            <span className="font-num font-semibold text-ink tabular-nums">{list.length}</span>
            {caseLabels.countUnit}
          </p>
        </div>
        <ul id="case-panel" role="tabpanel" aria-label={caseGroups.find((t) => t.id === tab)!.label} className="mt-12 grid gap-x-8 gap-y-16 md:mt-16 md:grid-cols-2 lg:grid-cols-12">
          {list.map((c, i) => (
            <li key={c.slug} className={tab === "all" && i < 2 ? "lg:col-span-6" : "lg:col-span-4"}>
              <CaseCard c={c} priority={i < 2} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <CaseGrid />
    </>
  );
}
