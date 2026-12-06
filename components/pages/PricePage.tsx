"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SubHero from "../ui/SubHero";
import CtaButton from "../ui/CtaButton";
import { CommonNotes, useCutAnimation } from "../sections/Pricing";
import PlanCards from "../ui/PlanCards";
import { Check } from "lucide-react";
import { compare, hiddenCost, pricePage, pricing, site } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* ── 1. 히어로: 서브페이지 공통 (SubHero) ── */
function PriceHero() {
  return <SubHero id="price-title" eyebrow={pricePage.eyebrow} title={pricing.title} sub={pricePage.heroSub} />;
}

/* ── 2. 일반 업체 vs 디자인지음: 일반 업체 칸에 줄이 그어지고, 디자인지음 칸만 남색 판으로 떠오른다 ── */
function Crossed({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      {text}
      <span data-cut-line aria-hidden="true" className="absolute inset-x-[-4px] top-1/2 h-[2px] origin-left bg-steel-deep/70" />
    </span>
  );
}

function Compare() {
  const root = useRef<HTMLElement>(null);
  useCutAnimation(root);
  const c = compare;
  const n = c.rows.length;
  // 데스크톱 격자: 머리 1줄 + 항목 n줄 + 바닥 1줄. 디자인지음 판은 3번째 칸 전체를 덮는다
  const at = (col: number, row: number) => ({ gridColumn: col, gridRow: row });
  return (
    <section ref={root} aria-labelledby="compare-title" className="section-y bg-paper text-ink">
      <div className="container-x">
        <h2 id="compare-title" className="text-title max-w-[16em] font-bold text-balance break-keep">
          {c.title.map((l, i) => (
            <span key={l} className={i === 0 ? "block text-ink/55" : "block"}>
              {l}
            </span>
          ))}
        </h2>
        <p className="mt-4 max-w-[30em] text-base leading-[1.7] text-ink/70 text-pretty break-keep md:mt-6 md:text-lg md:leading-[1.6]">{c.sub}</p>

        {/* 데스크톱: 3칸 비교표 */}
        <div
          role="table"
          aria-label={`${c.others}와 ${c.ours} 비교`}
          className="relative mt-16 hidden grid-cols-[minmax(0,0.7fr)_minmax(0,1.1fr)_minmax(0,1.4fr)] xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)_minmax(0,1.3fr)] lg:mt-24 lg:grid"
          style={{ gridTemplateRows: `repeat(${n + 2}, auto)` }}
        >
          {/* 디자인지음 판 (위아래로 조금 더 길게 떠오른다) */}
          <div
            aria-hidden="true"
            className="-my-8 rounded-[12px] bg-ink shadow-[0_32px_64px_-32px_color-mix(in_oklab,var(--color-ink)_60%,transparent)]"
            style={{ gridColumn: 3, gridRow: `1 / ${n + 3}` }}
          />

          <div role="row" className="contents">
            <span role="columnheader" style={at(1, 1)} className="self-end pb-6 text-sm font-semibold leading-none text-ink/55">
              {c.rowHead}
            </span>
            <span role="columnheader" style={at(2, 1)} className="self-end pb-6 pr-8 text-base font-semibold leading-none text-ink/55">
              {c.others}
            </span>
            <span role="columnheader" style={at(3, 1)} className="relative flex items-center gap-3 px-8 pb-6 pt-2 text-paper xl:px-10">
              <img src={site.logo} alt="" width={32} height={32} className="size-8" />
              <span className="text-xl font-bold leading-none tracking-[-0.02em]">{c.ours}</span>
              <span className="ml-auto rounded-[4px] bg-steel px-2 py-1 text-xs font-semibold leading-none text-ink">{c.oursTag}</span>
            </span>
          </div>

          {c.rows.map((r, i) => (
            <div role="row" key={r.label} className="contents">
              <span role="rowheader" style={at(1, i + 2)} className="flex items-center border-t border-ink/10 py-6 text-base font-semibold leading-[1.5] text-ink/70">
                {r.label}
              </span>
              <span role="cell" style={at(2, i + 2)} className="flex items-center border-t border-ink/10 py-6 pr-8 text-lg leading-[1.5] text-ink/45 break-keep">
                <Crossed text={r.others} />
              </span>
              <span role="cell" style={at(3, i + 2)} className="relative mx-8 flex items-center gap-3 border-t xl:mx-10 border-paper/10 py-6 text-paper">
                {/* 두 줄이 되어도 체크는 첫 줄 높이 가운데에 */}
                <span className="flex items-start gap-3 text-xl leading-[1.4]">
                  <span className="flex h-[1lh] shrink-0 items-center">
                    <Check aria-hidden="true" strokeWidth={2} className="size-5 text-steel" />
                  </span>
                  <span className="font-bold tracking-[-0.02em] break-keep">{r.ours}</span>
                </span>
              </span>
            </div>
          ))}

          <div role="row" className="contents">
            <span role="cell" style={{ gridColumn: "1 / 3", gridRow: n + 2 }} className="self-end border-t border-ink/10 pt-6 pr-8 text-sm leading-[1.6] text-ink/55 text-pretty">
              {c.note}
            </span>
            <span role="cell" style={at(3, n + 2)} className="relative flex flex-col gap-6 border-t border-paper/10 px-8 pt-8 xl:px-10">
              <span className="text-2xl font-bold leading-[1.3] tracking-[-0.02em] text-steel break-keep">{c.oursFoot}</span>
              <CtaButton className="w-full" />
            </span>
          </div>
        </div>

        {/* 태블릿·모바일: 디자인지음 카드 한 장 안에서 항목마다 일반 업체와 비교 */}
        <div className="mt-12 rounded-[12px] bg-ink px-5 py-6 text-paper min-[400px]:p-6 md:p-10 lg:hidden">
          <p className="flex items-center gap-3">
            <img src={site.logo} alt="" width={32} height={32} className="size-8" />
            <span className="text-xl font-bold leading-none tracking-[-0.02em]">{c.ours}</span>
            <span className="ml-auto rounded-[4px] bg-steel px-2 py-1 text-xs font-semibold leading-none text-ink max-[369px]:hidden">{c.oursTag}</span>
          </p>
          <p aria-hidden="true" className="mt-5 flex items-center gap-4 text-xs font-semibold leading-none text-mist">
            <span className="flex items-center gap-1">
              <Check strokeWidth={2} className="size-3.5 text-steel" />
              {c.legendOurs}
            </span>
            <span className="line-through decoration-paper/60">{c.legendOthers}</span>
          </p>
          <dl className="mt-5">
            {c.rows.map((r) => (
              <div key={r.label} className="border-t border-paper/10 py-5">
                <dt className="text-sm font-semibold leading-none text-mist">{r.label}</dt>
                <dd className="mt-3 flex items-start gap-2 text-[17px] leading-[1.4] min-[400px]:text-lg">
                  <span className="flex h-[1lh] shrink-0 items-center">
                    <Check aria-hidden="true" strokeWidth={2} className="size-5 text-steel" />
                  </span>
                  <span className="font-bold tracking-[-0.02em] break-keep">{r.ours}</span>
                </dd>
                <dd className="mt-2 pl-7 text-sm leading-[1.6] text-paper/55 break-keep">
                  <span className="sr-only">{c.others}: </span>
                  <span className="line-through decoration-paper/60">{r.others}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="border-t border-paper/10 pt-6">
            <p className="text-xl font-bold leading-[1.3] tracking-[-0.02em] text-steel">{c.oursFoot}</p>
            <CtaButton className="mt-6 w-full md:w-auto" />
          </div>
        </div>
        <p className="mt-6 text-sm leading-[1.6] text-ink/55 text-pretty lg:hidden">{c.note}</p>
      </div>
    </section>
  );
}

/* ── 3. 가격 카드 3칸 + 공통 안내 + CTA (비교 섹션과 구분되게 살짝 어두운 종이색) ── */
function Plans() {
  return (
    <section aria-label="제작 가격" className="section-y bg-[color-mix(in_oklab,var(--color-paper),var(--color-ink)_5%)] text-ink">
      <div className="container-x">
        <PlanCards />
        <div className="mt-6">
          <CommonNotes />
        </div>
        <div className="mt-16 flex flex-col gap-6 md:items-center md:text-center">
          <p className="text-lg font-semibold leading-[1.6] tracking-[-0.01em] text-pretty break-keep md:text-xl">
            {pricePage.ctaLead.map((l, i) => (
              <span key={l} className="md:block">
                {l}
                {i < pricePage.ctaLead.length - 1 && " "}
              </span>
            ))}
          </p>
          <CtaButton tone="light" watch className="w-full md:w-auto" />
        </div>
      </div>
    </section>
  );
}

/* ── 4. 숨은 비용: 남색 바탕 + 초대형 0원 + 약속 3칸 (배경 이미지 없음) ── */
function Hidden() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-zero]", {
          yPercent: 30,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-zero]", start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <section ref={root} id="hidden" aria-labelledby="hidden-title" className="relative isolate scroll-mt-20 overflow-hidden bg-ink pb-8 pt-24 text-paper md:pb-12 lg:py-32">
      <div className="container-x">
        <h2 id="hidden-title" className="text-title max-w-[20em] font-bold text-balance">
          {hiddenCost.title.map((line, i) => (
            <span key={line} className={i === 0 ? "block text-paper/60" : "block"}>
              {line}
            </span>
          ))}
        </h2>
        <p data-zero className="mt-8 flex items-baseline gap-2 text-steel">
          <span className="text-sm font-semibold leading-none text-paper/60">{hiddenCost.figureLabel}</span>
          <span className="font-num text-[clamp(7.45rem,4rem+14vw,15.26rem)] font-semibold leading-[0.85] tracking-[-0.06em] tabular-nums">0</span>
          <span className="text-[clamp(2rem,1.4rem+3vw,4rem)] font-bold leading-none">원</span>
        </p>
        <p className="mt-8 max-w-[32em] text-base leading-[1.7] text-paper/80 text-pretty md:text-lg md:leading-[1.6]">{hiddenCost.body}</p>
        <dl className="mt-16 grid gap-8 border-t border-paper/15 pt-8 lg:grid-cols-3 lg:gap-12">
          {hiddenCost.promises.map((p) => (
            <div key={p.title}>
              <dt className="text-lg font-bold leading-[1.5]">{p.title}</dt>
              <dd className="mt-2 text-base leading-[1.7] text-paper/75 text-pretty">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function PricePage() {
  return (
    <>
      <PriceHero />
      <Compare />
      <Plans />
      <Hidden />
    </>
  );
}
