"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SubHero from "../ui/SubHero";
import Faq from "../ui/Faq";
import SmartLink from "../ui/SmartLink";
import { faq, faqPage, site } from "@/lib/content";

/* ── 1. 히어로: 서브페이지 공통 (SubHero) ── */
function FaqHero() {
  return <SubHero id="faq-title" eyebrow={faqPage.eyebrow} title={faqPage.title} sub={faq.aside} />;
}

/** 톡톡 질문 · 가격 · 제작 사례 바로가기 */
function QuickLinks({ className = "" }: { className?: string }) {
  const link =
    "group flex min-h-11 w-full items-center justify-between gap-2 py-2 text-base font-semibold leading-none transition-colors duration-300 ease-expo";
  return (
    <ul className={`flex-col border-t border-ink/10 ${className}`}>
      <li className="border-b border-ink/10">
        <SmartLink href={site.talkUrl} className={`${link} text-steel-deep hover:text-ink`}>
          {faq.askLabel}
          <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="size-4" />
        </SmartLink>
      </li>
      {[faqPage.priceLink, faqPage.workLink].map((l) => (
        <li key={l.href} className="border-b border-ink/10">
          <a href={l.href} className={`${link} hover:text-steel-deep`}>
            {l.label}
            <ArrowRight aria-hidden="true" strokeWidth={1.75} className="size-4 transition-transform duration-300 ease-expo group-hover:translate-x-1" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ── 2. 질문 전체: 왼쪽에 질문 수 · 분류 목차(현재 위치 표시) · 바로가기, 오른쪽에 분류별 아코디언 ── */
function FaqList() {
  const groups = faq.groups.map((g) => ({ ...g, items: g.items.map((f, i) => ({ q: f.q, a: f.pageA ?? f.a, anchor: `faq-${g.id}-${i + 1}` })) }));
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const [active, setActive] = useState(groups[0].id);

  // 화면 가운데 근처에 있는 분류를 목차에 표시한다
  useEffect(() => {
    const els = groups.map((g) => document.getElementById(`faq-${g.id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id.replace("faq-", ""))),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section aria-label={faq.title} className="section-y bg-paper text-ink">
      <div className="container-x grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="flex items-baseline gap-2">
            <span className="font-num text-[clamp(3.815rem,2.8rem+4vw,5.96rem)] font-semibold leading-[0.85] tracking-[-0.05em] text-steel-deep tabular-nums">
              {total}
            </span>
            <span className="text-base font-semibold leading-none text-ink/60">{faqPage.listLabel}</span>
          </p>

          <nav aria-label={faqPage.indexLabel} className="mt-8">
            {/* 모바일·태블릿: 2열 바로가기 / 데스크톱: 세로 목차 */}
            <ul className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-0 lg:border-t lg:border-ink/10">
              {groups.map((g) => {
                const on = active === g.id;
                return (
                  <li key={g.id} className="lg:border-b lg:border-ink/10">
                    <a
                      href={`#faq-${g.id}`}
                      aria-current={on ? "location" : undefined}
                      className={`group flex min-h-12 items-center justify-between gap-3 rounded-[4px] border border-ink/12 px-4 text-base font-semibold leading-none transition-colors duration-300 ease-expo hover:border-steel-deep hover:text-steel-deep lg:min-h-14 lg:rounded-none lg:border-0 lg:px-0 ${on ? "lg:text-ink" : "lg:text-ink/45"}`}
                    >
                      <span className="relative flex items-center">
                        {/* 현재 분류: 왼쪽 선이 그어지고 글자가 그만큼 밀린다 */}
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 hidden h-[1.5px] w-6 origin-left bg-steel-deep transition-transform duration-500 ease-expo lg:block ${on ? "scale-x-100" : "scale-x-0"}`}
                        />
                        <span className={`transition-transform duration-500 ease-expo ${on ? "lg:translate-x-9" : ""}`}>{g.title}</span>
                      </span>
                      <span className="font-num text-sm leading-none text-ink/45 tabular-nums">{g.items.length}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* 모바일에서는 질문을 먼저 보여주고, 바로가기는 목록 아래에 둔다 */}
          <QuickLinks className="mt-12 hidden lg:flex" />
        </div>

        <div className="flex flex-col gap-16 md:gap-24 lg:pb-16">
          {groups.map((g, gi) => (
            <div key={g.id} id={`faq-${g.id}`} className="scroll-mt-24">
              <h2 className="mb-6 flex items-baseline gap-3 text-title font-bold tracking-[-0.02em]">
                {g.title}
              </h2>
              <Faq items={g.items} defaultOpen={gi === 0 ? 0 : null} />
            </div>
          ))}
          <QuickLinks className="flex lg:hidden" />
        </div>
      </div>
    </section>
  );
}

export default function FaqPage() {
  return (
    <>
      <FaqHero />
      <FaqList />
    </>
  );
}
