"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { process, site } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const num = (i: number) => String(i + 1).padStart(2, "0");

function Bubble({ from, text }: { from: string; text: string }) {
  const studio = from === "studio";
  return (
    <div data-bubble className={`flex items-end gap-2 ${studio ? "origin-bottom-left" : "origin-bottom-right flex-row-reverse"}`}>
      {studio && (
        <img src={site.logo} alt="" width={32} height={32} className="size-8 shrink-0 rounded-full bg-paper/8 p-1" />
      )}
      <p
        className={`max-w-[80%] rounded-[16px] px-4 py-3 text-base leading-[1.6] text-pretty md:max-w-[72%] ${
          studio ? "rounded-bl-[4px] bg-paper/10 text-paper" : "rounded-br-[4px] bg-steel text-ink"
        }`}
      >
        <span className="sr-only">{studio ? process.chat.studio : process.chat.owner}: </span>
        {text}
      </p>
    </div>
  );
}

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const groups = gsap.utils.toArray<HTMLElement>("[data-thread]");
      const index = gsap.utils.toArray<HTMLElement>("[data-index]");
      const setActive = (n: number) => index.forEach((el, i) => el.toggleAttribute("data-on", i <= n));

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        setActive(-1);

        /** 단계 하나의 대화: 말풍선이 오가고, 상대가 답하기 전에 "입력 중" 점이 잠깐 깜빡인다 */
        const thread = (g: HTMLElement) => {
          const bubbles = g.querySelectorAll("[data-bubble]");
          const typing = g.querySelector("[data-typing]");
          const tl = gsap.timeline({ defaults: { ease: "expo.out", duration: 0.5 } });
          tl.to(bubbles[0], { opacity: 1, y: 0, scale: 1 });
          if (bubbles[1] && typing) {
            // "입력 중"은 점이 한 번만 깜빡이고 바로 답장으로 넘어간다 (약 0.6초)
            tl.to(typing, { opacity: 1, y: 0, duration: 0.15 }, "-=0.2")
              .to(typing.querySelectorAll("span"), { opacity: 0.25, duration: 0.14, stagger: { each: 0.07, repeat: 1, yoyo: true } })
              .to(typing, { opacity: 0, duration: 0.1 })
              .to(bubbles[1], { opacity: 1, y: 0, scale: 1 }, "-=0.1");
          }
          return tl;
        };

        groups.forEach((g) => {
          gsap.set(g.querySelectorAll("[data-bubble]"), { opacity: 0, y: 16, scale: 0.92 });
          gsap.set(g.querySelector("[data-typing]"), { opacity: 0, y: 8 });
        });

        // 대화는 반드시 01 → 04 순서로 한 줄로 재생한다.
        // 뒤 단계가 먼저 화면에 들어와도(빠른 스크롤·큰 화면) 앞 단계를 모두 마친 뒤에 이어 붙인다.
        const seq = gsap.timeline({ paused: true });
        let queued = 0;
        const enqueueUpTo = (gi: number) => {
          while (queued <= gi) {
            const k = queued;
            seq.call(() => setActive(k), undefined, ">");
            seq.add(thread(groups[k]), ">");
            seq.to({}, { duration: 0.15 }, ">"); // 단계 사이 숨 고르기
            queued++;
          }
          seq.play();
        };
        groups.forEach((g, gi) => {
          ScrollTrigger.create({ trigger: g, start: "top 72%", once: true, onEnter: () => enqueueUpTo(gi) });
        });
        return () => setActive(groups.length - 1);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const chat = process.chat;

  return (
    <section ref={root} aria-labelledby="process-title" className="section-y bg-ink text-paper">
      <div className="container-x grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        {/* 왼쪽: 제목 + 단계 목차 (데스크톱 고정) */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="process-title" className="text-title font-bold text-balance">
            {process.title}
          </h2>
          <ol className="mt-8 hidden space-y-4 lg:block">
            {process.steps.map((s, i) => (
              <li
                key={s.title}
                data-index
                data-on=""
                className="flex items-center gap-4 text-lg font-semibold leading-[1.5] text-paper/30 transition-colors duration-500 ease-expo data-on:text-paper"
              >
                <span className="w-6 font-num text-sm leading-none text-steel tabular-nums">{num(i)}</span>
                {s.title}
              </li>
            ))}
          </ol>
          <p className="mt-8 text-base font-semibold leading-[1.6] text-steel md:text-lg">{process.note}</p>
        </div>

        {/* 오른쪽: 채팅 창 */}
        <div aria-label={chat.label} role="group" className="rounded-[16px] border border-paper/10 bg-paper/[0.03] p-4 md:p-8">
          <div className="flex flex-col gap-12">
            {chat.threads.map((thread, ti) => (
              <div key={ti} data-thread className="flex flex-col gap-4">
                {/* 단계 구분 */}
                <p className="flex items-center gap-4 text-sm font-semibold leading-none text-paper/70">
                  <span className="h-px flex-1 bg-paper/12" />
                  <span className="flex items-center gap-2">
                    <span className="font-num text-steel tabular-nums">{num(ti)}</span>
                    {process.steps[ti].title}
                  </span>
                  <span className="h-px flex-1 bg-paper/12" />
                </p>
                {thread.map((m, mi) => (
                  <div key={mi} className="contents">
                    {mi === 1 && (
                      <div
                        data-typing
                        aria-hidden="true"
                        className={`flex h-0 gap-1 overflow-visible opacity-0 motion-reduce:hidden ${m.from === "studio" ? "pl-10" : "justify-end"}`}
                      >
                        <span className="size-1.5 rounded-full bg-paper/60" />
                        <span className="size-1.5 rounded-full bg-paper/60" />
                        <span className="size-1.5 rounded-full bg-paper/60" />
                      </div>
                    )}
                    <Bubble from={m.from} text={m.text} />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs leading-[1.5] text-paper/55">{chat.exampleNote}</p>
        </div>
      </div>
    </section>
  );
}
