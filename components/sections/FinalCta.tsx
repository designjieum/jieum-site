"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import CtaButton from "../ui/CtaButton";
import ScreenRow from "../ui/ScreenRow";
import { finalCta, site } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** 가로로 흐르는 화면 줄: 줄마다 다른 화면 · 방향(좌·우 교차) · 속도 */
const ROWS = [
  { dur: "90s", delay: "-12s", dir: "left" },
  { dur: "76s", delay: "-40s", dir: "right" },
  { dur: "104s", delay: "-64s", dir: "left" },
] as const;
const rowScreens = (r: number) => finalCta.screens.filter((_, i) => i % ROWS.length === r);


/** 한국 시간 기준으로 지금 상담 가능한지 */
function useStatus() {
  const [state, setState] = useState<"open" | "beforeOpen" | "afterClose" | null>(null);
  useEffect(() => {
    const check = () => {
      const hour = Number(
        new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Seoul" }).format(new Date()),
      );
      const s = finalCta.status;
      setState(hour < s.openHour ? "beforeOpen" : hour >= s.closeHour ? "afterClose" : "open");
    };
    check();
    const t = window.setInterval(check, 60_000);
    return () => window.clearInterval(t);
  }, []);
  return state;
}

/** 모든 페이지 공통 마지막 장면. 지금까지 만든 실제 작업 화면들이 어둡게 흐른다. */
/**
 * joined: 바로 위 섹션도 같은 남색 바탕일 때 (가격 페이지의 숨은 비용 섹션 다음).
 * 모바일·태블릿에서만 화면 높이 가운데 정렬을 풀고 위 여백을 줄인다 (PC는 원래 간격 유지).
 */
export default function FinalCta({ joined = false }: { joined?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const status = useStatus();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 주연: 제목 1줄은 오른쪽에서, 2줄은 왼쪽에서 들어온다
        const tl = gsap.timeline({
          defaults: { ease: "expo.out", duration: 1 },
          scrollTrigger: { trigger: "[data-final-title]", start: "top 80%", once: true },
        });
        tl.from("[data-final-line='0']", { x: 48, opacity: 0 }, 0).from("[data-final-line='1']", { x: -48, opacity: 0 }, 0.1);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="final-title"
      className={`relative isolate flex overflow-hidden bg-ink text-paper ${joined ? "pb-24 pt-16 lg:min-h-svh lg:items-center lg:py-32" : "min-h-svh items-center py-24 lg:py-32"}`}
    >
      {/* 실제 작업 화면들이 가로 줄로, 줄마다 좌우 번갈아 흐른다 */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 flex flex-col justify-center gap-6 overflow-hidden opacity-[0.24]">
        {ROWS.map((row, r) => (
          <ScreenRow key={r} screens={rowScreens(r)} {...row} />
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/60 to-ink" />

      <div className="container-x">
        {/* 지금 상담 가능 여부 */}
        <p className="flex min-h-6 items-center gap-2 text-sm font-semibold leading-none" aria-live="polite">
          <span className="relative flex size-2.5 items-center justify-center">
            {status === "open" && <span className="call-ring absolute inset-0 rounded-full bg-steel" />}
            <span className={`relative size-2.5 rounded-full ${status === "open" ? "bg-steel" : "bg-mist"}`} />
          </span>
          <span className={status === "open" ? "text-steel" : "text-mist"}>
            {status ? finalCta.status[status] : site.hours}
          </span>
          {status && <span className="text-paper/45">· {site.hours}</span>}
        </p>

        <h2
          id="final-title"
          data-final-title
          className="mt-8 text-[clamp(1.953rem,1rem+3.6vw,3.815rem)] font-bold leading-[1.25] tracking-[-0.03em] text-balance"
        >
          <span data-final-line="0" className="block">
            {finalCta.title[0]}
          </span>
          <span data-final-line="1" className="block text-steel">
            {finalCta.title[1]}
          </span>
        </h2>

        {/* 왼쪽 설명과 오른쪽 상담 안내의 첫 줄 높이를 맞춘다 (위쪽 정렬) */}
        <div className="mt-12 grid gap-8 border-t border-paper/12 pt-8 lg:mt-16 lg:grid-cols-2 lg:items-start lg:gap-16 lg:pt-12">
          <p className="max-w-[28em] text-base leading-[1.7] text-paper/80 text-pretty md:text-lg md:leading-[1.6]">
            {finalCta.sub}
          </p>
          <div>
            <p className="text-lg font-semibold leading-[1.6] tracking-[-0.01em] text-pretty md:text-xl md:leading-[1.6]">{finalCta.lead}</p>
            <CtaButton watch label={finalCta.button} className="mt-6 w-full md:w-auto" />
            <p className="mt-4 max-w-[28em] text-sm leading-[1.6] text-paper/70 text-pretty">{finalCta.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
