"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check } from "lucide-react";
import PlanCards from "../ui/PlanCards";
import { pricing } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** 일반 업체 칸의 비용에 스크롤에 맞춰 줄이 그어진다 ([data-cut-line]) */
export function useCutAnimation(scope: React.RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 주연: 비용 이름에 차례로 줄이 그어진다
        gsap.utils.toArray<HTMLElement>("[data-cut-line]").forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: line, start: "top 80%", end: "top 55%", scrub: 0.4 },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope },
  );
}

export function CommonNotes() {
  return (
    <div className="grid gap-8 rounded-[8px] bg-ink/[0.04] p-6 md:p-8 lg:grid-cols-[7fr_5fr] lg:gap-16">
      <div>
        <h3 className="text-base font-bold leading-[1.6]">{pricing.commonTitle}</h3>
        <ul className="mt-4 space-y-2">
          {pricing.common.map((c) => (
            <li key={c} className="flex items-start gap-2 text-base leading-[1.7] text-ink/80">
              <span className="flex h-[1lh] shrink-0 items-center">
                <Check aria-hidden="true" strokeWidth={1.75} className="size-4 text-steel-deep" />
              </span>
              <span className="text-pretty">{c}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-base font-bold leading-[1.6]">{pricing.addonTitle}</h3>
        <p className="mt-4 text-base leading-[1.7] text-ink/80 text-pretty">{pricing.addon}</p>
      </div>
    </div>
  );
}

/** 홈: 가격 (자주 묻는 질문은 HomeFaq 섹션으로 분리) */
export default function Pricing() {
  return (
    <section aria-labelledby="pricing-title" className="section-y bg-paper text-ink">
      <div className="container-x">
        <h2 id="pricing-title" className="text-title max-w-[16em] font-bold text-balance break-keep">
          {pricing.homeTitle}
        </h2>
        <p className="mt-4 max-w-[30em] text-base leading-[1.7] text-ink/70 text-pretty break-keep md:mt-6 md:text-lg md:leading-[1.6]">
          {pricing.homeSub}
        </p>

        <div className="mt-12 md:mt-16">
          <PlanCards />
        </div>

        {/* 월 고정 관리·유지비 0원: 박스 없이 타이포 크기로 강조 */}
        <p className="mt-8 text-lg font-bold leading-[1.5] tracking-[-0.01em] md:mt-10 md:text-xl">
          {pricing.monthlyFee.label}{" "}
          <span className="text-steel-deep">
            {pricing.monthlyFee.value}
            {pricing.monthlyFee.unit}
          </span>
        </p>
      </div>
    </section>
  );
}
