"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { problems } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * 휴대폰 속 문제 위치 (화면 높이 기준 %).
 * 목록 순서와 같다: 01 전화번호(맨 아래) · 02 흔한 말 · 03 가격·사진 없음 · 04 오래된 화면
 */
const MARKER_TOP = ["93%", "19%", "42%", "57.5%"];

function MockPhone({ active, all }: { active: number; all: boolean }) {
  const m = problems.mock;
  return (
    <div role="img" aria-label={m.label} className="relative mx-auto w-[220px] md:w-[280px] lg:w-[300px]">
      <div className="rounded-[34px] bg-ink p-[7px]">
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[28px] bg-paper">
          {/* 머리 */}
          <div className="absolute inset-x-[7%] top-[2.5%] flex h-[3.5%] items-center justify-between">
            <span className="text-[11px] font-semibold leading-none text-ink/60">{m.shop}</span>
            <span className="flex flex-col gap-[3px]">
              <span className="h-px w-3 bg-ink/40" />
              <span className="h-px w-3 bg-ink/40" />
              <span className="h-px w-3 bg-ink/40" />
            </span>
          </div>
          {/* 흔한 말 배너 */}
          <div className="absolute inset-x-[7%] top-[8%] flex h-[22%] flex-col items-center justify-center gap-2 rounded-[6px] bg-ink/10 text-center">
            <span className="text-[13px] font-bold leading-none text-ink/55">{m.slogan}</span>
            <span className="text-[10px] leading-none text-ink/45">{m.sloganSub}</span>
          </div>
          {/* 사진·가격 없음 */}
          <div className="absolute inset-x-[7%] top-[33%] grid h-[18%] grid-cols-2 gap-[6%]">
            {[0, 1].map((i) => (
              <div key={i} className="grid place-items-center rounded-[6px] border border-dashed border-ink/20">
                <span className="text-[9px] leading-none text-ink/40">{m.emptyImage}</span>
              </div>
            ))}
          </div>
          {/* 오래된 공지 */}
          <div className="absolute inset-x-[7%] top-[55%] flex h-[5%] items-center border-y border-ink/10">
            <span className="text-[10px] leading-none text-ink/45 tabular-nums">{m.notice}</span>
          </div>
          {/* 긴 글 */}
          <div className="absolute inset-x-[7%] top-[64%] space-y-[8px]">
            {[92, 80, 88, 70, 84, 60, 76].map((w, i) => (
              <span key={i} className="block h-[3px] rounded-full bg-ink/12" style={{ width: `${w}%` }} />
            ))}
          </div>
          {/* 맨 아래 전화번호 */}
          <div className="absolute inset-x-0 bottom-0 flex h-[9%] items-center justify-center bg-ink/8">
            <span className="text-[10px] leading-none text-ink/45 tabular-nums">{m.phone}</span>
          </div>
        </div>
      </div>

      {MARKER_TOP.map((top, i) => {
        const on = all || active === i;
        return (
          <span
            key={i}
            aria-hidden="true"
            data-on={on ? "" : undefined}
            style={{ top }}
            className="absolute -right-4 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-ink/15 bg-paper font-num text-[13px] font-semibold leading-none text-ink/45 tabular-nums transition-[background-color,color,border-color,transform] duration-300 ease-expo data-on:scale-110 data-on:border-steel-deep data-on:bg-steel-deep data-on:text-paper "
          >
            {i + 1}
          </span>
        );
      })}
    </div>
  );
}

export default function Problems() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);
  const [all, setAll] = useState(true);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // 데스크톱: 목록 항목이 화면 가운데에 오면 휴대폰의 해당 표시가 켜진다
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        setAll(false);
        gsap.utils.toArray<HTMLElement>("[data-problem]").forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 60%",
            end: "bottom 60%",
            onToggle: (self) => self.isActive && setActive(i),
          });
        });
        return () => setAll(true);
      });

      // 마무리 문장: 스크롤에 따라 흐린 글자가 차례로 진해진다 (태블릿 이상)
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-hl-word]",
          { opacity: 0.18 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: "[data-hl]", start: "top 80%", end: "bottom 50%", scrub: true },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="problems-title" className="section-y bg-paper text-ink">
      <div className="container-x">
        <h2 id="problems-title" className="text-title max-w-[16em] font-bold text-balance">
          {problems.title}
        </h2>

        <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
          {/* 휴대폰: 데스크톱에서 고정 */}
          <div className="lg:sticky lg:top-[calc(50vh-300px)] lg:self-start">
            <MockPhone active={active} all={all} />
          </div>

          <ol className="lg:pt-[8vh]">
            {problems.items.map((text, i) => {
              const on = all || active === i;
              return (
                <li
                  key={text}
                  data-problem
                  data-on={on ? "" : undefined}
                  className="group/p flex items-start gap-4 border-t border-ink/10 py-8 last:border-b md:gap-8 lg:min-h-[28vh] lg:py-12"
                >
                  {/* 번호를 문장 첫 줄 높이(1lh)의 가운데에 맞춘다 */}
                  <span className="flex h-[1lh] shrink-0 items-center text-lg leading-[1.6] md:text-xl md:leading-[1.6]">
                    <span className="w-8 font-num text-base font-semibold leading-none text-ink/35 tabular-nums transition-colors duration-300 ease-expo group-data-on/p:text-steel-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <p className="max-w-[24em] text-lg font-medium leading-[1.6] tracking-[-0.01em] text-ink/60 text-pretty transition-colors duration-300 ease-expo group-data-on/p:text-ink md:text-xl md:leading-[1.6]">
                    {text}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        <p
          data-hl
          className="mx-auto mt-20 max-w-[22em] text-center text-xl font-semibold leading-[1.5] tracking-[-0.02em] text-balance md:text-2xl md:leading-[1.45] lg:mt-32"
        >
          {problems.closing.map((sentence, si) => (
            <span key={sentence} className={si > 0 ? "mt-4 block" : "block"}>
              {sentence.split(" ").map((w, wi) => (
                <span key={wi} data-hl-word className="inline">
                  {w}{" "}
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
