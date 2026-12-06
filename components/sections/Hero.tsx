"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import CtaButton from "../ui/CtaButton";
import PhoneScreen from "../ui/PhoneScreen";
import ScreenRow from "../ui/ScreenRow";
import { hero } from "@/lib/content";

gsap.registerPlugin(useGSAP);

/** 데스크톱 세 줄의 흐르는 화면: 9장을 3장씩 나눠 줄마다 다른 화면 · 속도 · 시작점 */
const COLUMNS = [
  { offset: 0, dur: "72s", delay: "-8s" },
  { offset: 3, dur: "58s", delay: "-30s" },
  { offset: 6, dur: "86s", delay: "-52s" },
];

function ScreenColumn({ offset, dur, delay }: (typeof COLUMNS)[number]) {
  const list = hero.screens.slice(offset, offset + 3);
  return (
    <div className="w-[clamp(140px,11.5vw,208px)] shrink-0">
      {/* 간격은 gap 대신 아래 여백으로 줘야 -50% 이동이 정확히 한 묶음과 맞는다 */}
      <div className="screen-track flex flex-col" style={{ ["--dur" as string]: dur, ["--delay" as string]: delay }}>
        {[...list, ...list].map((src, i) => (
          <div key={i} className="pb-6">
            <PhoneScreen src={src} variant={i + offset} placeholder={false} eager={i < list.length} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo("[data-hero-fade='eyebrow']", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.8 }, 0)
          .fromTo(
            "[data-hero-line] > span",
            // CSS 시작 상태(translate 110%)를 GSAP이 px 값 y로 읽어 남기므로 y를 0으로 함께 지운다
            { y: 0, yPercent: 110 },
            { y: 0, yPercent: 0, duration: 0.9, stagger: 0.1 },
            0,
          )
          .fromTo("[data-hero-fade='sub']", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.9 }, 0.35)
          .fromTo("[data-hero-fade='flow']", { opacity: 0 }, { opacity: 1, duration: 0.9 }, 0.4);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink pt-[72px]">
      {/* 데스크톱: 오른쪽 세로로 흐르는 작업 화면 */}
      <div
        data-hero-fade="flow"
        aria-hidden="true"
        className="screen-flow absolute inset-y-0 right-0 hidden w-[48%] justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent_8%,black_26%,black_78%,transparent)] xl:flex"
      >
        {COLUMNS.map((c, i) => (
          <div key={i} className={i === 1 ? "pt-24" : ""}>
            <ScreenColumn {...c} />
          </div>
        ))}
      </div>

      <div className="container-x relative grid xl:min-h-[calc(100svh-72px)] xl:grid-cols-[55fr_45fr] xl:items-center">
        <div className="relative z-10 pb-12 pt-12 md:pb-16 md:pt-20 xl:py-24">
          <p
            data-hero-fade="eyebrow"
            className="mb-6 text-base font-semibold leading-[1.5] tracking-[-0.01em] text-steel text-balance break-keep md:mb-8 md:text-lg"
          >
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" aria-label={hero.headline.join(" ")} className="text-hero font-bold text-paper text-balance">
            {hero.headline.map((line) => (
              <span key={line} data-hero-line aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
                <span className="block">{line}</span>
              </span>
            ))}
          </h1>

          <p
            data-hero-fade="sub"
            className="mt-6 max-w-[28em] text-lg font-medium leading-[1.6] tracking-[-0.01em] text-paper/90 text-pretty md:mt-8 md:text-xl md:leading-[1.6]"
          >
            {hero.sub.map((line, i) => (
              <span key={line}>
                {i > 0 && " "}
                <span className="md:block">{line}</span>
              </span>
            ))}
          </p>

          <CtaButton id="hero-cta" watch className="mt-10 w-full md:mt-12 md:w-auto" />
          <p className="mt-4 text-sm leading-[1.6] text-mist">
            {hero.reassure.map((t, i) => (
              <span key={t} className="whitespace-nowrap">
                {i > 0 && <span aria-hidden="true" className="mx-2 text-paper/25">·</span>}
                {t}
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* 모바일 · 태블릿: 버튼 아래로 실제 작업 화면이 가로로 흐른다 (좌우 끝은 부드럽게 사라짐) */}
      <div
        data-hero-fade="flow"
        aria-hidden="true"
        className="overflow-hidden pb-16 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] md:pb-24 xl:hidden"
      >
        <ScreenRow offset={0} dur="70s" delay="-6s" dir="left" itemClass="w-[148px] pr-4 md:w-[188px] md:pr-6" eager />
      </div>
    </section>
  );
}
